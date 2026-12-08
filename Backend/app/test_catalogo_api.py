from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient

from administrador.models import ModeloMoto, Producto, TipoMoto


class CatalogoApiTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        cls.categoria = TipoMoto.objects.create(nombre="Moto Deportiva")
        modelo = ModeloMoto.objects.create(
            nombre="Modelo de prueba", tipo=cls.categoria, cilindraje="300 cc",
            peso="170 kg", potencia_maxima="40 hp", torque_maximo="29 Nm",
            tipo_motor="Bicilíndrico",
        )
        cls.producto = Producto.objects.create(
            modelo=modelo, descripcion="Descripción de prueba", precio=4500000,
            stock=3, imagen="productos/prueba.png",
        )

    def setUp(self):
        self.api = APIClient()
        self.lista = reverse("producto-api-list")

    def test_lista_publica_paginada(self):
        respuesta = self.api.get(self.lista)
        self.assertEqual(respuesta.status_code, 200)
        self.assertEqual(respuesta.data["count"], 1)
        self.assertEqual(respuesta.data["results"][0]["precio"], 4500000)

    def test_ficha_incluye_datos_tecnicos_y_medio_relativo(self):
        respuesta = self.api.get(reverse("producto-api-detail", args=[self.producto.pk]))
        self.assertEqual(respuesta.data["cilindraje"], "300 cc")
        self.assertEqual(respuesta.data["stock"], 3)
        self.assertEqual(respuesta.data["imagen"], "/media/productos/prueba.png")
        self.assertEqual(respuesta.data["categoria"]["id"], self.categoria.pk)

    def test_filtros_restringen_resultados(self):
        for filtro in ({"precio_minimo": 5000000}, {"disponible": "false"}, {"buscar": "inexistente"}):
            with self.subTest(filtro=filtro):
                respuesta = self.api.get(self.lista, filtro)
                self.assertEqual(respuesta.status_code, 200)
                self.assertEqual(respuesta.data["count"], 0)
        self.assertEqual(self.api.get(self.lista, {"categoria": self.categoria.pk}).data["count"], 1)

    def test_filtros_invalidos_devuelven_400(self):
        for filtro in ({"precio_minimo": -1}, {"orden": "id"}, {"categoria": "texto"}, {"precio_minimo": 10, "precio_maximo": 5}):
            with self.subTest(filtro=filtro):
                self.assertEqual(self.api.get(self.lista, filtro).status_code, 400)

    def test_catalogo_solo_permite_lectura(self):
        self.assertEqual(self.api.post(self.lista, {}).status_code, 405)
        self.assertEqual(self.api.delete(reverse("producto-api-detail", args=[self.producto.pk])).status_code, 405)
        self.assertTrue(Producto.objects.filter(pk=self.producto.pk).exists())

    def test_producto_y_pagina_inexistentes_devuelven_404(self):
        self.assertEqual(self.api.get(reverse("producto-api-detail", args=[99999])).status_code, 404)
        self.assertEqual(self.api.get(self.lista, {"page": 999}).status_code, 404)

    def test_documentacion_y_categorias(self):
        self.assertEqual(self.api.get(reverse("categoria-api-list")).data[0]["nombre"], self.categoria.nombre)
        self.assertEqual(self.api.get(reverse("api-schema")).status_code, 200)
