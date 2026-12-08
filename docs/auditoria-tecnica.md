# Auditoría técnica de MetalCyclse

Se revisó el árbol de `Fas` en `8b1fecf`. La revisión abarcó rutas, vistas, modelos, migraciones, configuraciones, plantillas, JavaScript y el inventario de archivos versionados. Las referencias de código apuntan al [commit auditado](https://github.com/FeLipe-Andaur/MetalCyclse/tree/8b1fecfd2e6d27ed2fb15a0e4acedd0cf06bd85f).

## Inventario y decisiones técnicas

| Área | Estado encontrado | Decisión técnica |
| --- | --- | --- |
| Catálogo | Seis vistas y plantillas consultan productos por el nombre de su categoría. Las fichas ya contienen cilindrada, peso, potencia, torque y motor. | Conservar categorías y fichas. Introducir slugs estables, marcas consultables y campos numéricos normalizados para filtros. Mantener el valor original cuando no se pueda convertir con certeza. |
| Productos | `TipoMoto`, `ModeloMoto` y `Producto` ya expresan categoría, modelo y oferta. Producto almacena precio entero, imagen y stock. | Evolucionar los modelos existentes con migraciones. Extraer galería e inventario estructurado cuando existan reglas de reserva. Mantener enteros CLP y restricciones de valores no negativos. |
| Cuentas | `Cliente` guarda la contraseña en claro. Coexisten el inicio de sesión de Django y uno manual basado en una sesión con el nombre del cliente. El registro alterna mayúsculas en el nombre de la plantilla. | Usar `User` y perfiles asociados, validar en servidor y exigir restablecimiento a las cuentas importadas tras resolver duplicados y colisiones con cuentas administrativas. |
| Carrito y pagos | El carrito persiste en `localStorage`. Los botones de categorías no coinciden con el selector de JavaScript y vaciar puede conservar el acumulador. El botón de pago muestra un aviso y limpia el carrito. | Implementar carrito, pedido y estados de pago en el servidor. Sustituir el comportamiento simulado al verificar el flujo de integración. |
| Administración | Hay CRUD de productos con permisos de Django. La eliminación modifica datos mediante GET. | Preservar permisos y flujos útiles. Limitar mutaciones a métodos apropiados con CSRF, registrar auditoría y añadir operaciones de inventario, pedidos y reservas. |
| Recursos | Hay 48 archivos bajo `image/` con un duplicado exacto bajo los estáticos de Django. El fondo `bg.png` ocupa 3.878.584 bytes por copia. También hay 64 archivos bajo `Backend/media/`. | Mantener logotipo y originales. Publicar una copia optimizada de cada activo utilizado y revisar derechos y origen antes de mover imágenes de la carpeta de subidas. |
| Higiene y dependencias | 7.161 de 7.434 archivos versionados pertenecen a `Backend/myvenv/`. El manifiesto declaraba Django 4.1.2, el entorno incluido tiene Django 5.0.6 y faltaban las dependencias de formularios. | Retirar el entorno copiado y los `.pyc` del índice en una fase posterior. Crear el entorno a partir de dependencias declaradas y verificar actualizaciones en CI. |

## Riesgos y orden de trabajo

- **P0 para cualquier despliegue.** Eliminar contraseñas en claro del flujo activo, usar nuevas credenciales y sacar la base SQLite del índice. Revisar su contenido de forma privada con el propietario. La auditoría no abrió esa base ni comprobó si contenía datos reales.
- **P1 para habilitar compras.** Calcular precios y totales en servidor, bloquear inventario dentro de la transacción y hacer repetibles los reintentos de checkout y confirmación sin duplicar cargos ni pedidos.
- **P1 para el panel.** Verificar permisos por objeto y por rol, proteger mutaciones con CSRF, validar imágenes cargadas y separar las vistas administrativas de la tienda.
- **P2 para mantenimiento y rendimiento.** Unificar categorías, documentar el nuevo contrato API, reducir activos duplicados y simplificar las dependencias del frontend.

La clave de Django y la de clima aparecen en el commit auditado. El propietario debe rotar las credenciales que sigan activas en sus proveedores. La sustitución de los valores del código y cualquier tratamiento del historial se gestionan aparte.

## Verificaciones

La copia temporal del código auditado usó Python 3.12, Django 5.2.20 y una base SQLite creada para la prueba. `check` finalizó sin incidencias, `makemigrations --check --dry-run` detectó cero cambios y las migraciones se aplicaron desde cero. La portada, el registro por GET y las seis categorías devolvieron HTTP 200. El comando de pruebas detectó cero casos de prueba. Se reprodujeron fallos funcionales del carrito en una ejecución aislada de JavaScript. La verificación con PostgreSQL, las pruebas de concurrencia, la accesibilidad visual y Webpay quedan para las fases correspondientes.

[Versiones de Django con soporte](https://www.djangoproject.com/download/#supported-versions)
