from django.contrib.auth import get_user_model
from django.test import Client, TestCase, TransactionTestCase
from django.db import connection
from django.db.migrations.executor import MigrationExecutor
from django.urls import reverse

from .models import Cliente


class CuentasTests(TestCase):
    def datos(self):
        return {
            "nombre": "José Muñoz", "fecha_nacimiento": "1995-01-01",
            "telefono": "912345678", "direccion": "Dirección de prueba",
            "email": "cliente@example.com", "contraseña": "UnaClaveLarga!6793",
        }

    def test_registro_crea_cuenta_con_hash_y_sesion(self):
        datos = self.datos()
        self.assertRedirects(self.client.post(reverse("app:registro_cliente"), datos), reverse("home"))
        usuario = get_user_model().objects.get(username=datos["email"])
        self.assertTrue(usuario.check_password(datos["contraseña"]))
        self.assertNotEqual(usuario.password, datos["contraseña"])
        self.assertEqual(Cliente.objects.get().usuario, usuario)
        self.assertEqual(int(self.client.session["_auth_user_id"]), usuario.pk)

    def test_registro_duplicado_no_crea_otro_perfil(self):
        self.client.post(reverse("app:registro_cliente"), self.datos())
        datos = self.datos()
        datos["email"] = datos["email"].upper()
        self.assertEqual(self.client.post(reverse("app:registro_cliente"), datos).status_code, 200)
        self.assertEqual(Cliente.objects.count(), 1)

    def test_datos_incompletos_y_clave_debil_se_rechazan(self):
        self.assertEqual(self.client.post(reverse("app:registro_cliente"), {}).status_code, 200)
        datos = self.datos()
        datos["contraseña"] = "123"
        self.client.post(reverse("app:registro_cliente"), datos)
        self.assertFalse(Cliente.objects.exists())

    def test_login_y_logout_usan_sesion_django(self):
        usuario = get_user_model().objects.create_user(username="cliente@example.com", password="ClaveCompleja!671")
        respuesta = self.client.post(reverse("app:login"), {"email": "CLIENTE@example.com", "contraseña": "ClaveCompleja!671"})
        self.assertEqual(respuesta.status_code, 302)
        self.assertEqual(int(self.client.session["_auth_user_id"]), usuario.pk)
        self.assertEqual(self.client.get(reverse("app:logout")).status_code, 405)
        self.assertEqual(self.client.post(reverse("app:logout")).status_code, 302)
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_login_incorrecto_no_abre_sesion(self):
        self.client.post(reverse("app:login"), {"email": "inexistente@example.com", "contraseña": "ClaveIncorrecta"})
        self.assertNotIn("_auth_user_id", self.client.session)

    def test_registro_requiere_csrf(self):
        cliente = Client(enforce_csrf_checks=True)
        self.assertEqual(cliente.post(reverse("app:registro_cliente"), self.datos()).status_code, 403)


class MigracionCuentasTests(TransactionTestCase):
    def test_migracion_no_asocia_duplicados_ni_cuentas_existentes(self):
        ejecutor = MigrationExecutor(connection)
        origen = [("app", "0008_alter_cliente_email_alter_cliente_table")]
        destino = [("app", "0009_cuentas_de_clientes")]
        # Reconstruimos solo el esquema de prueba para ensayar una migración irreversible.
        with connection.schema_editor() as esquema:
            esquema.delete_model(Cliente)
            esquema.create_model(ejecutor.loader.project_state(origen).apps.get_model("app", "Cliente"))
        ejecutor.migrate(origen, fake=True)
        try:
            antiguos = ejecutor.loader.project_state(origen).apps
            ClienteAnterior = antiguos.get_model("app", "Cliente")
            UsuarioAnterior = get_user_model()
            UsuarioAnterior.objects.create(username="ocupado@example.com", password="!")
            for correo in ["valido@example.com", "duplicado@example.com", "DUPLICADO@example.com", "ocupado@example.com", "correo-invalido"]:
                ClienteAnterior.objects.create(
                    nombre="Cliente anterior", fecha_nacimiento="1990-01-01",
                    telefono="912345678", direccion="Dirección de prueba",
                    email=correo, contraseña="ClaveAnteriorExpuesta",
                )
            ejecutor = MigrationExecutor(connection)
            ejecutor.migrate(destino)
            nuevos = ejecutor.loader.project_state(destino).apps
            ClienteNuevo = nuevos.get_model("app", "Cliente")
            UsuarioNuevo = nuevos.get_model("auth", "User")
            self.assertEqual(ClienteNuevo.objects.filter(usuario__isnull=False).count(), 1)
            self.assertEqual(ClienteNuevo.objects.count(), 5)
            cuenta = UsuarioNuevo.objects.get(username="valido@example.com")
            self.assertTrue(cuenta.password.startswith("!"))
            self.assertNotIn("contraseña", [campo.name for campo in ClienteNuevo._meta.fields])
        finally:
            MigrationExecutor(connection).migrate(destino)
