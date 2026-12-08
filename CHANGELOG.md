# Historial de versiones

## 2.0.0-alpha.1 — 8 de diciembre de 2026

Primera versión alfa local de la modernización de MetalCyclse, desarrollada en la rama Fas. Su alcance es el catálogo conectado y la base de seguridad de Django.

### Incorporado

- Frontend Next.js 16.5.1 con React 19.3.1, TypeScript estricto y Tailwind CSS.
- Diseño revisado con navbar Comercial estática, carrusel, categorías con efecto glass, tarjetas horizontales glass y footer comercial.
- Catálogo consultado desde Django con búsqueda, categoría, rango de precios, disponibilidad, ordenamiento y paginación.
- Fichas con descripción, imagen, precio CLP, stock y especificaciones técnicas.
- API REST versionada bajo /api/v1/ con contrato OpenAPI y Swagger.
- Importación transaccional del catálogo histórico con ensayo, detección de conflictos y repetición idempotente.
- Registro y sesiones Django con hashing, validación en servidor y migración de perfiles heredados.
- Configuración de secretos por entorno y eliminación administrativa mediante POST, permisos y CSRF.
- README, auditoría, plan de modernización y guías de arranque.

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
- Revisar los precios, existencias y textos técnicos de los 18 productos históricos antes de su uso comercial.
- Resolver los conflictos de cuentas heredadas y preparar el restablecimiento de contraseñas.
- Completar la rotación de credenciales históricas y el saneamiento de archivos heredados.

### Distribución

El tag anotado v2.0.0-alpha.1 se crea localmente sobre el commit que contiene estas notas y la versión del paquete frontend. Las publicaciones de la rama, del tag y de la prerelease de GitHub requieren autorización del propietario.

La base local importada y los secretos de ejecución quedan excluidos de Git. Consulta [la guía del catálogo React](docs/catalogo-react.md) para reproducir el entorno.
