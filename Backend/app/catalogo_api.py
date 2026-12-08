from django.db.models import Q
from drf_spectacular.utils import extend_schema, extend_schema_view
from rest_framework import serializers, viewsets
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import AllowAny

from administrador.models import Producto, TipoMoto


class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = TipoMoto
        fields = ("id", "nombre")


class ProductoSerializer(serializers.ModelSerializer):
    nombre = serializers.CharField(source="modelo.nombre", read_only=True)
    categoria = CategoriaSerializer(source="modelo.tipo", read_only=True)
    cilindraje = serializers.CharField(source="modelo.cilindraje", read_only=True)
    peso = serializers.CharField(source="modelo.peso", read_only=True)
    potencia_maxima = serializers.CharField(source="modelo.potencia_maxima", read_only=True)
    torque_maximo = serializers.CharField(source="modelo.torque_maximo", read_only=True)
    tipo_motor = serializers.CharField(source="modelo.tipo_motor", read_only=True)
    imagen = serializers.SerializerMethodField()

    def get_imagen(self, producto) -> str | None:
        # La ruta relativa permite servir medios bajo el mismo origen del frontend.
        return producto.imagen.url if producto.imagen else None

    class Meta:
        model = Producto
        fields = (
            "id", "nombre", "categoria", "descripcion", "precio", "stock", "imagen",
            "cilindraje", "peso", "potencia_maxima", "torque_maximo", "tipo_motor",
        )


class FiltrosCatalogoSerializer(serializers.Serializer):
    buscar = serializers.CharField(required=False, max_length=100, allow_blank=True)
    categoria = serializers.IntegerField(required=False, min_value=1)
    precio_minimo = serializers.IntegerField(required=False, min_value=0)
    precio_maximo = serializers.IntegerField(required=False, min_value=0)
    disponible = serializers.BooleanField(required=False, default=None, allow_null=True)
    orden = serializers.ChoiceField(
        required=False, choices=("nombre", "precio", "-precio"), default="nombre"
    )

    def validate(self, datos):
        if datos.get("precio_minimo", 0) > datos.get("precio_maximo", float("inf")):
            raise ValidationError("El precio mínimo debe ser menor o igual al máximo.")
        return datos


@extend_schema_view(list=extend_schema(parameters=[FiltrosCatalogoSerializer]))
class CatalogoViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = ProductoSerializer
    permission_classes = (AllowAny,)
    queryset = Producto.objects.select_related("modelo", "modelo__tipo").all()

    def get_queryset(self):
        productos = super().get_queryset()
        if self.action != "list":
            return productos
        filtros = FiltrosCatalogoSerializer(data=self.request.query_params)
        filtros.is_valid(raise_exception=True)
        datos = filtros.validated_data
        if datos.get("buscar"):
            productos = productos.filter(
                Q(modelo__nombre__icontains=datos["buscar"])
                | Q(descripcion__icontains=datos["buscar"])
            )
        if "categoria" in datos:
            productos = productos.filter(modelo__tipo_id=datos["categoria"])
        if "precio_minimo" in datos:
            productos = productos.filter(precio__gte=datos["precio_minimo"])
        if "precio_maximo" in datos:
            productos = productos.filter(precio__lte=datos["precio_maximo"])
        if datos.get("disponible") is not None:
            productos = productos.filter(stock__gt=0) if datos["disponible"] else productos.filter(stock=0)
        campo = {"nombre": "modelo__nombre", "precio": "precio", "-precio": "-precio"}
        # La clave primaria estabiliza el orden entre páginas cuando se repiten precios.
        return productos.order_by(campo[datos["orden"]], "pk")


class CategoriaViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = CategoriaSerializer
    permission_classes = (AllowAny,)
    queryset = TipoMoto.objects.order_by("nombre", "pk")
    pagination_class = None
