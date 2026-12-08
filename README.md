# MetalCyclse

MetalCyclse es un proyecto de comercio electrónico de motocicletas para Chile. Su aplicación original, desarrollada con Django y Bootstrap, incluye un catálogo de seis categorías, fichas técnicas y gestión administrativa de productos.

## Estado de MetalCyclse 2.0

La rama `Fas` incorpora la auditoría, la base de seguridad y el catálogo conectado con React, Next.js y Django REST Framework. La tienda original sigue siendo la referencia para validar las categorías, las imágenes, el logotipo y las reglas que deban conservarse.

- [Notas de versión 2.0.0-alpha.1](CHANGELOG.md)
- [Catálogo React conectado y arranque local](docs/catalogo-react.md)
- [Diagnóstico técnico y línea base](docs/auditoria-tecnica.md)
- [Arquitectura objetivo y plan por fases](docs/plan-modernizacion.md)

## Reproducir la línea base

Utiliza Python 3.12 en un entorno virtual nuevo. Los comandos de PowerShell instalan las dependencias verificadas y ejecutan las comprobaciones sin aplicar migraciones sobre el archivo SQLite versionado. Las pruebas de Django que usan base de datos se ejecutan con una base de pruebas independiente.

```powershell
py -3.12 -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r Backend\requirements.txt
$env:DJANGO_DEBUG='1'
$env:DJANGO_SECRET_KEY = & .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(64))"
& .\.venv\Scripts\python.exe Backend\manage.py check
& .\.venv\Scripts\python.exe Backend\manage.py makemigrations --check --dry-run
& .\.venv\Scripts\python.exe Backend\manage.py test app administrador
```

La configuración actual exige variables de entorno. Consulta la [guía de seguridad del backend](docs/seguridad-backend.md) para arrancar el proyecto, ejecutar las pruebas y preparar la migración de clientes.

## Colaboración y versiones

Los cambios de 2.0 se integran de forma incremental en `Fas`, con mensajes de commit en español. Los comentarios documentan reglas de negocio, decisiones de seguridad y transacciones donde ayudan a entender el código. La versión local actual es `v2.0.0-alpha.1`. Su alcance, verificaciones y funciones pendientes están documentados en el [historial de versiones](CHANGELOG.md). La primera candidata a versión estable se preparará al completar los criterios del [plan de modernización](docs/plan-modernizacion.md). Publicar una rama, etiqueta, release o despliegue requiere autorización explícita.
