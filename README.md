# MetalCyclse

Plataforma de comercio electrónico de motocicletas para Chile. Un catálogo visual permite explorar modelos, consultar sus características técnicas y conocer precios en pesos chilenos y disponibilidad.

## Experiencia de catálogo

- Portada con carrusel fotográfico y acceso a seis categorías de motocicletas.
- Búsqueda por modelo, filtros por categoría, precio y disponibilidad, ordenamiento y paginación.
- Fichas individuales con fotografía, descripción, precio, existencias y especificaciones técnicas.
- Diseño adaptable con navegación comercial estática, tarjetas horizontales y superficies de cristal oscuro.
- Gestión administrativa de productos en Django y API REST documentada con OpenAPI y Swagger.

## Tecnología

| Capa | Tecnologías |
| --- | --- |
| Interfaz | Next.js, React, TypeScript y Tailwind CSS |
| Backend | Django y Django REST Framework |
| API | REST bajo `/api/v1/`, OpenAPI y Swagger |
| Datos en desarrollo | SQLite |
| Datos previstos para producción | PostgreSQL |

## Estado de desarrollo

La versión `v0.1.0-alpha.1` incluye la portada, el catálogo conectado y las fichas de motocicletas. El registro y las sesiones están implementados en Django. La integración de cuentas en React, el carrito persistente, el checkout, las reservas y los pagos siguen pendientes de implementación en la tienda.

Los precios, existencias y textos técnicos requieren validación comercial antes de publicar la plataforma para ventas. Consulta el [alcance de la versión](CHANGELOG.md) y el [plan de desarrollo](docs/plan-desarrollo.md).

## Instalación local

Requisitos: Python 3.12, Node.js compatible con Next.js 16 y npm. Ejecuta desde la raíz del repositorio en PowerShell:

```powershell
py -3.12 -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r Backend\requirements.txt
$env:DJANGO_DEBUG='1'
$env:DJANGO_ALLOWED_HOSTS='localhost,127.0.0.1'
$env:DJANGO_SECRET_KEY = & .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(64))"
& .\.venv\Scripts\python.exe Backend\manage.py migrate
& .\.venv\Scripts\python.exe Backend\manage.py runserver 127.0.0.1:8000
```

En otra terminal:

```powershell
npm.cmd ci --prefix frontend
npm.cmd run dev --prefix frontend
```

Abre [MetalCyclse](http://127.0.0.1:3000) y la [documentación de la API](http://127.0.0.1:8000/api/v1/docs/). La base local se crea sin productos. La [guía del catálogo](docs/catalogo-react.md) explica la configuración del backend, los recursos gráficos y la carga validada de datos. Consulta la [guía de seguridad](docs/seguridad-backend.md) antes de aplicar migraciones sobre datos existentes.

## Verificación

Con las variables de entorno configuradas:

```powershell
& .\.venv\Scripts\python.exe Backend\manage.py check
& .\.venv\Scripts\python.exe Backend\manage.py makemigrations --check --dry-run
& .\.venv\Scripts\python.exe Backend\manage.py test app administrador
npm.cmd run typecheck --prefix frontend
npm.cmd run build --prefix frontend
```

## Documentación

- [Historial de versiones](CHANGELOG.md)
- [Catálogo, API y entorno local](docs/catalogo-react.md)
- [Arquitectura y plan de desarrollo](docs/plan-desarrollo.md)
- [Seguridad de cuentas y configuración](docs/seguridad-backend.md)
- [Auditoría técnica](docs/auditoria-tecnica.md)
- [Sistema visual](docs/diseno/README.md)

## Colaboración

El desarrollo se integra en la rama `Fas`, con commits en español. Los comentarios de código explican reglas de negocio, decisiones de seguridad y operaciones que requieren contexto. Cada versión documenta su alcance, verificaciones y requisitos pendientes antes de producción.
