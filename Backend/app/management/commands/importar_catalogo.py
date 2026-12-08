import sqlite3
from contextlib import closing
from pathlib import Path

from django.core.management.base import BaseCommand, CommandError
from django.db import connection, transaction

from administrador.models import ModeloMoto, Producto, TipoMoto


class Command(BaseCommand):
    help = "Importa exclusivamente el catálogo desde una copia SQLite histórica."

    def add_arguments(self, parser):
        parser.add_argument("--origen", required=True)
        parser.add_argument("--aplicar", action="store_true")

    def handle(self, *args, **options):
        origen = Path(options["origen"]).resolve()
        if not origen.is_file():
            raise CommandError("No existe la base de origen.")
        if origen == Path(connection.settings_dict["NAME"]).resolve():
            raise CommandError("El origen y el destino deben ser distintos.")
        tablas = [
            (TipoMoto, "administrador_tipomoto", ("id", "nombre")),
            (ModeloMoto, "administrador_modelomoto", (
                "id", "nombre", "tipo_id", "cilindraje", "peso", "potencia_maxima",
                "torque_maximo", "tipo_motor",
            )),
            (Producto, "administrador_producto", (
                "id", "modelo_id", "descripcion", "precio", "imagen", "stock",
            )),
        ]
        try:
            # Solo se leen las tablas y columnas de catálogo expresamente enumeradas.
            with closing(sqlite3.connect(origen.as_uri() + "?mode=ro", uri=True)) as fuente:
                fuente.row_factory = sqlite3.Row
                conjuntos = [
                    (modelo, [dict(fila) for fila in fuente.execute(
                        f"SELECT {', '.join(campos)} FROM {tabla} ORDER BY id"
                    )])
                    for modelo, tabla, campos in tablas
                ]
            with transaction.atomic():
                for modelo, filas in conjuntos:
                    for fila in filas:
                        identificador = fila.pop("id")
                        if modelo is Producto and (fila["precio"] < 0 or fila["stock"] < 0):
                            raise CommandError("Hay productos con importes o existencias negativos.")
                        registro, creado = modelo.objects.get_or_create(pk=identificador, defaults=fila)
                        if not creado and any(getattr(registro, campo) != valor for campo, valor in fila.items()):
                            raise CommandError("El destino tiene registros diferentes. Revisa la importación en una base nueva.")
                    self.stdout.write(f"{modelo.__name__}: {len(filas)} registros comprobados.")
                if not options["aplicar"]:
                    transaction.set_rollback(True)
            self.stdout.write("Importación aplicada." if options["aplicar"] else "Ensayo completado. Usa --aplicar para guardar.")
        except sqlite3.Error as error:
            raise CommandError("No fue posible leer las tablas del catálogo histórico.") from error
