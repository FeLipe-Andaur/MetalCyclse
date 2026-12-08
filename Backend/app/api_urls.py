from django.urls import path
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from rest_framework.routers import DefaultRouter

from .catalogo_api import CatalogoViewSet, CategoriaViewSet

router = DefaultRouter()
router.register("productos", CatalogoViewSet, basename="producto-api")
router.register("categorias", CategoriaViewSet, basename="categoria-api")

urlpatterns = [
    path("schema/", SpectacularAPIView.as_view(), name="api-schema"),
    path("docs/", SpectacularSwaggerView.as_view(url_name="api-schema"), name="api-docs"),
    *router.urls,
]
