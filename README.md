# MetalCyclse

MetalCyclse es un proyecto de comercio electrónico de motocicletas para Chile. Su aplicación original, desarrollada con Django y Bootstrap, incluye un catálogo de seis categorías, fichas técnicas y gestión administrativa de productos.

## Estado de MetalCyclse 2.0

La rama `Fas` contiene la auditoría técnica y la preparación de la modernización. La tienda original sigue siendo la referencia para validar las categorías, las imágenes, el logotipo y las reglas que deban conservarse.

- [Diagnóstico técnico y línea base](docs/auditoria-tecnica.md)
- [Arquitectura objetivo y plan por fases](docs/plan-modernizacion.md)

## Reproducir la línea base

Utiliza Python 3.12 en un entorno virtual nuevo. Los comandos de PowerShell instalan las dependencias verificadas y ejecutan las comprobaciones sin aplicar migraciones sobre el archivo SQLite versionado. Las pruebas de Django que usan base de datos se ejecutan con una base de pruebas independiente.

```powershell
py -3.12 -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r Backend\requirements.txt
& .\.venv\Scripts\python.exe Backend\manage.py check
& .\.venv\Scripts\python.exe Backend\manage.py makemigrations --check --dry-run
& .\.venv\Scripts\python.exe Backend\manage.py test
```

La configuración original usa una clave de Django versionada, modo de depuración y un registro que guarda contraseñas en claro. Ejecuta esta línea base en un entorno local de evaluación con datos ficticios. La configuración de producción forma parte de la modernización.

## Colaboración y versiones

Los cambios de 2.0 se integran de forma incremental en `Fas`, con mensajes de commit en español. Los comentarios documentan reglas de negocio, decisiones de seguridad y transacciones donde ayudan a entender el código. La primera etiqueta candidata se creará cuando la tienda y su flujo de compra cumplan los criterios del [plan de modernización](docs/plan-modernizacion.md). Publicar una rama, etiqueta, release o despliegue requiere autorización explícita.
