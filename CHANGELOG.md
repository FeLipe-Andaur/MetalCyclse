# Historial de versiones

## 0.1.0-alpha.1 — 8 de diciembre de 2026

MetalCyclse — Catálogo y fichas técnicas. Versión preliminar con interfaz React, API Django y gestión administrativa de productos, desarrollada en la rama `Fas`.

### Incorporado

- Frontend Next.js 16.5.1 con React 19.3.1, TypeScript estricto y Tailwind CSS.
- Diseño con navegación comercial estática, carrusel, categorías con efecto glass, tarjetas horizontales glass y footer comercial.
- Catálogo consultado desde Django con búsqueda, categoría, rango de precios, disponibilidad, ordenamiento y paginación.
- Fichas con descripción, imagen, precio CLP, stock y especificaciones técnicas.
- API REST versionada bajo /api/v1/ con contrato OpenAPI y Swagger.
- Importación transaccional del catálogo desde SQLite con ensayo, detección de conflictos y repetición idempotente.
- Registro y sesiones Django con hashing, validación en servidor y vinculación de perfiles a cuentas.
- Configuración de secretos por entorno y eliminación administrativa mediante POST, permisos y CSRF.
- README, auditoría, arquitectura, plan de desarrollo y guías de arranque.

### Verificación

- 22 pruebas del backend aprobadas.
- Validación de OpenAPI sin advertencias.
- Compilación de producción de Next.js y comprobación de TypeScript aprobadas.
- Recorrido de búsqueda y ficha R15 verificado en navegador.
- Imagen y adaptación de la ficha comprobadas a 390 píxeles.

### Pendiente

- Integrar login, registro y recuperación de contraseña en React.
- Implementar carrito persistente, checkout, reservas e integración Webpay.
- Migrar a PostgreSQL y completar la infraestructura y el pipeline de seguridad.
- Completar comparador, galería de imágenes y filtros por marca y cilindrada.
- Validar los precios, existencias y textos técnicos de los 18 productos cargados antes de su uso comercial.
- Resolver los conflictos de perfiles importados y preparar el restablecimiento de contraseñas.
- Completar la rotación de credenciales expuestas y retirar del índice la base de datos y el entorno virtual incluidos en el repositorio.

### Distribución

La versión se identifica con el tag anotado `v0.1.0-alpha.1` y la release **MetalCyclse — Catálogo y fichas técnicas**. Su estado es preliminar y no habilita compras ni pagos.

La base local importada y los secretos de ejecución quedan excluidos de Git. Consulta [la guía del catálogo React](docs/catalogo-react.md) para reproducir el entorno.
