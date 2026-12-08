# Seguridad de cuentas y configuración

El registro utiliza usuarios Django y crea el perfil Cliente en la misma transacción. Los nombres con tildes se admiten, la fecha de nacimiento no puede ser futura y la contraseña se valida con las reglas de Django. Los correos se normalizan a minúsculas y se comprueban contra cuentas y perfiles registrados.

## Migración de clientes

La migración 0009 vincula los perfiles con correo válido y único a una cuenta nueva con contraseña inutilizable. Los correos duplicados, inválidos o que colisionen con cuentas existentes quedan con usuario vacío para revisión manual. Los perfiles se conservan y se elimina la columna de contraseñas expuestas. La migración es irreversible. Antes de aplicarla sobre datos reales, conserva una copia privada y ensaya la importación.

Los clientes migrados requieren un proceso de restablecimiento y verificación de titularidad. La entrega de correos y la resolución administrativa de colisiones siguen pendientes.

## Configuración local

PowerShell permite configurar el entorno del proceso. Una clave estable evita invalidar sesiones al reiniciar.

```powershell
$env:DJANGO_DEBUG='1'
$env:DJANGO_ALLOWED_HOSTS='localhost,127.0.0.1'
$env:DJANGO_SECRET_KEY = & .\.venv\Scripts\python.exe -c "import secrets; print(secrets.token_urlsafe(64))"
& .\.venv\Scripts\python.exe Backend/manage.py migrate
& .\.venv\Scripts\python.exe Backend/manage.py runserver
```

Django usa Backend/local.sqlite3 en desarrollo. DJANGO_DATABASE_PATH permite indicar una copia de prueba. El archivo .env.example documenta las variables y su carga corresponde al proceso o al futuro Compose.

## Producción y pendientes

DEBUG queda desactivado por defecto. La configuración exige una clave de al menos 50 caracteres y hosts explícitos. Se activan cookies seguras, redirección HTTPS, HttpOnly para sesión y protección de contenido. HSTS no incluye subdominios ni preload hasta verificar su infraestructura. PostgreSQL, proxy, CSP y límites de frecuencia siguen pendientes. La API del catálogo y la interfaz React están disponibles; la integración de cuentas en React sigue pendiente.

Las credenciales expuestas requieren rotación en sus proveedores. La base de datos y el entorno virtual incluidos en el repositorio deben retirarse del índice; el tratamiento del historial requiere un procedimiento específico.

## Verificación

Once pruebas cubren registro, hashing, duplicados, validación, sesión, CSRF, permisos administrativos y migración de perfiles válidos, duplicados y colisiones. Ejecución desde la raíz del repositorio, después de configurar las variables.

```powershell
& .\.venv\Scripts\python.exe Backend/manage.py test app administrador
& .\.venv\Scripts\python.exe Backend/manage.py makemigrations --check --dry-run
```

[Configuración de despliegue de Django](https://docs.djangoproject.com/en/5.2/howto/deployment/checklist/)
