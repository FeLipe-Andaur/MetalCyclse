import sqlite3
from contextlib import closing
import tempfile
from io import StringIO
from pathlib import Path

from django.core.management import call_command
from django.core.management.base import CommandError
from django.test import TestCase

from administrador.models import ModeloMoto, Producto, TipoMoto


class ImportacionCatalogoTests(TestCase):
    def setUp(self):
        self.temporal = tempfile.TemporaryDirectory()
        self.addCleanup(self.temporal.cleanup)
        self.origen = Path(self.temporal.name) / "catalogo.sqlite3"
        with closing(sqlite3.connect(self.origen)) as fuente, fuente:
            fuente.executescript("""
                CREATE TABLE administrador_tipomoto (id INTEGER PRIMARY KEY, nombre TEXT);
                CREATE TABLE administrador_modelomoto (
                    id INTEGER PRIMARY KEY, nombre TEXT, tipo_id INTEGER, cilindraje TEXT,
                    peso TEXT, potencia_maxima TEXT, torque_maximo TEXT, tipo_motor TEXT
                );
                CREATE TABLE administrador_producto (
                    id INTEGER PRIMARY KEY, modelo_id INTEGER, descripcion TEXT,
                    precio INTEGER, imagen TEXT, stock INTEGER
                );
                INSERT INTO administrador_tipomoto VALUES (1, 'Moto de prueba');
                INSERT INTO administrador_modelomoto VALUES
                    (1, 'Modelo de prueba', 1, '150 cc', '120 kg', '15 hp', '12 Nm', 'Motor');
                INSERT INTO administrador_producto VALUES
                    (1, 1, 'Descripción', 1000000, '', 2);
            """)

    def ejecutar(self, aplicar=False):
        call_command("importar_catalogo", origen=str(self.origen), aplicar=aplicar, stdout=StringIO())

    def test_ensayo_no_guarda_datos(self):
        self.ejecutar()
        self.assertFalse(TipoMoto.objects.exists())
        self.assertFalse(Producto.objects.exists())

    def test_importacion_repetida_conserva_datos_y_origen(self):
        original = self.origen.read_bytes()
        self.ejecutar(aplicar=True)
        self.ejecutar(aplicar=True)
        self.assertEqual(Producto.objects.count(), 1)
        self.assertEqual(ModeloMoto.objects.count(), 1)
        self.assertEqual(Producto.objects.get().precio, 1000000)
        self.assertEqual(self.origen.read_bytes(), original)

    def test_producto_invalido_revierte_toda_la_importacion(self):
        with closing(sqlite3.connect(self.origen)) as fuente, fuente:
            fuente.execute("UPDATE administrador_producto SET precio = -1")
        with self.assertRaises(CommandError):
            self.ejecutar(aplicar=True)
        self.assertFalse(TipoMoto.objects.exists())
        self.assertFalse(Producto.objects.exists())

    def test_conflicto_no_sobrescribe_catalogo_destino(self):
        TipoMoto.objects.create(pk=1, nombre="Otro nombre")
        with self.assertRaises(CommandError):
            self.ejecutar(aplicar=True)
        self.assertEqual(TipoMoto.objects.get(pk=1).nombre, "Otro nombre")
        self.assertFalse(Producto.objects.exists())
