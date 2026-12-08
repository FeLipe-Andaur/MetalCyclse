# Catálogo conectado con React y Django

La aplicación en frontend/ usa Next.js App Router, React, TypeScript estricto y Tailwind CSS. La portada, el catálogo y las fichas individuales consultan la API Django. La consulta de precios y existencias utiliza respuestas sin caché para reflejar los cambios del backend.

## Entorno local

Se utiliza Python 3.12 y Node.js compatible con Next.js 16.5.1. Desde la raíz, en una terminal PowerShell.

```powershell
& .\.venv\Scripts\python.exe -m pip install -r Backend/requirements.txt
$env:DJANGO_DEBUG='1'
$env:DJANGO_ALLOWED_HOSTS='localhost,127.0.0.1'
$env:DJANGO_SECRET_KEY = & .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(64))"
& .\.venv\Scripts\python.exe Backend/manage.py migrate
& .\.venv\Scripts\python.exe Backend/manage.py runserver 127.0.0.1:8000
```

Conserva la clave de entorno entre reinicios cuando necesites mantener sesiones. En otra terminal.

```powershell
npm.cmd ci --prefix frontend
npm.cmd run build --prefix frontend
npm.cmd run start --prefix frontend
```

Abrir http://127.0.0.1:3000. Para desarrollo usa npm.cmd run dev --prefix frontend. El compilador usa Webpack porque Turbopack no pudo conectar sus procesos de PostCSS mediante loopback en este entorno Windows.

BACKEND_URL se configura en frontend/.env.local. Las peticiones del servidor Next.js consultan Django y las rutas /api/v1/, /media/ y /assets/ se reenvían bajo el mismo origen del navegador. Los archivos gráficos permanecen en sus carpetas originales de Django.

## Importación histórica del catálogo

El comando importa exclusivamente las tablas de TipoMoto, ModeloMoto y Producto. Abre el origen SQLite en modo de solo lectura, valida conflictos y ejecuta la escritura en una transacción. Repetir una importación idéntica conserva los registros. Un conflicto en destino interrumpe la operación.

```powershell
& .\.venv\Scripts\python.exe Backend/manage.py importar_catalogo --origen Backend/db.sqlite3
& .\.venv\Scripts\python.exe Backend/manage.py importar_catalogo --origen Backend/db.sqlite3 --aplicar
```

En el ensayo local se importaron 6 categorías, 18 modelos y 18 productos a Backend/local.sqlite3. Los precios, existencias y especificaciones proceden de la base histórica del proyecto. Requieren confirmación comercial y revisión de textos truncados. La copia local queda excluida de Git.

## API

| Ruta | Función |
| --- | --- |
| /api/v1/productos/ | Catálogo paginado de 12 productos |
| /api/v1/productos/{id}/ | Ficha individual con precio, stock y especificaciones |
| /api/v1/categorias/ | Categorías del catálogo |
| /api/v1/schema/ | Contrato OpenAPI |
| /api/v1/docs/ | Swagger |

El catálogo admite buscar, categoria, precio_minimo, precio_maximo, disponible, orden y page. El orden admite nombre, precio y -precio. Los filtros inválidos responden HTTP 400 y los productos o páginas inexistentes responden HTTP 404. La API pública del catálogo permite lectura.

## Verificación y pendientes

Se ejecutaron 22 pruebas del backend para cuentas, permisos, catálogo e importación. La importación se probó en modo ensayo, repetición, conflicto y reversión ante importes negativos. El contrato OpenAPI pasó la validación sin advertencias. La compilación de producción de Next.js pasó TypeScript estricto.

En navegador se verificaron la búsqueda de R15, su ficha con precio y especificaciones y la carga de imágenes. La ficha se revisó a 390 píxeles sin desbordamiento horizontal.

El login y registro de Django siguen disponibles en la aplicación heredada. La integración de cuentas en React, recuperación de contraseña, carrito persistente, checkout, reservas, pagos y PostgreSQL siguen pendientes. La versión actual usa SQLite local y servidores de desarrollo para la revisión.

Las imágenes se sirven sin optimización de Next.js durante la integración local. La optimización, la galería múltiple, los filtros por marca y cilindrada, el comparador y los controles de seguridad de producción corresponden a las fases siguientes.
