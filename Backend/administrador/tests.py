from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from django.test import Client, TestCase
from django.urls import reverse

from .models import ModeloMoto, Producto, TipoMoto


class EliminacionProductoTests(TestCase):
    def setUp(self):
        tipo = TipoMoto.objects.create(nombre="Moto Urbana")
        modelo = ModeloMoto.objects.create(nombre="Modelo de prueba", tipo=tipo)
        self.producto = Producto.objects.create(modelo=modelo, descripcion="Prueba", precio=1000, stock=1)
        self.url = reverse("administrador:eliminar_producto", args=[self.producto.pk])
        self.usuario = get_user_model().objects.create_user(username="operador", password="ClaveDePrueba!684")

    def autorizar(self):
        self.usuario.user_permissions.add(Permission.objects.get(codename="delete_producto"))
        self.client.force_login(self.usuario)

    def test_get_con_permiso_conserva_producto(self):
        self.autorizar()
        self.assertEqual(self.client.get(self.url).status_code, 405)
        self.assertTrue(Producto.objects.filter(pk=self.producto.pk).exists())

    def test_post_sin_permiso_conserva_producto(self):
        self.client.force_login(self.usuario)
        self.assertEqual(self.client.post(self.url).status_code, 403)
        self.assertTrue(Producto.objects.filter(pk=self.producto.pk).exists())

    def test_post_con_permiso_elimina_producto(self):
        self.autorizar()
        self.assertRedirects(self.client.post(self.url), reverse("administrador:lista_productos"), fetch_redirect_response=False)
        self.assertFalse(Producto.objects.filter(pk=self.producto.pk).exists())

    def test_post_sin_csrf_es_rechazado(self):
        self.autorizar()
        cliente = Client(enforce_csrf_checks=True)
        cliente.force_login(self.usuario)
        self.assertEqual(cliente.post(self.url).status_code, 403)
        self.assertTrue(Producto.objects.filter(pk=self.producto.pk).exists())
