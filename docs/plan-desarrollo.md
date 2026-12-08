# Arquitectura y plan de desarrollo de MetalCyclse

## Arquitectura objetivo

- **Tienda pública.** Next.js con App Router, React y TypeScript estricto. Tailwind y componentes de shadcn/ui para el sistema visual, Lucide para iconos, Motion con respeto a movimiento reducido y React Hook Form con Zod para formularios interactivos. La identidad visual se apoya en el logotipo y el catálogo de MetalCyclse. El diseño usa grafito, blanco y rojo con imágenes del proyecto como elemento principal.
- **Backend modular.** Django 5.2 LTS, Django REST Framework y una especificación OpenAPI bajo `/api/v1/` con Swagger. El código se organiza por dominio dentro de un solo proceso Django. Las vistas y serializadores consumen las mismas operaciones de negocio que el panel.
- **Datos.** PostgreSQL como destino de producción. Se conservan los identificadores y relaciones del catálogo mediante migraciones y una importación validada. Los pedidos guardan instantáneas de sus líneas e importes. Los índices se eligen a partir de filtros y consultas reales.
- **Identidad y seguridad.** Sesiones Django con CSRF, cookies HttpOnly para sesión y Secure en producción, permisos por rol y propietario, límites de frecuencia y almacenamiento de secretos por entorno. Nginx publica frontend y API bajo el mismo origen para evitar CORS abierto. La configuración de producción incluye CSP, cabeceras HTTP y DEBUG desactivado. Los controles se documentan con referencia a OWASP Top 10 y ASVS.
- **Inventario y pagos.** Checkout transaccional que bloquea existencias en orden consistente y calcula precios desde el catálogo. El pago y la reserva con abono comparten un contrato de proveedor para Webpay Plus. La confirmación concilia identificador, moneda, monto y estado en el backend. Los reintentos se reconcilian mediante claves idempotentes y restricciones únicas. La aplicación guarda referencias y estados, sin datos de tarjeta.
- **Operación.** Compose para desarrollo con servicios web, API, PostgreSQL y proxy cuando corresponda. Configuraciones de desarrollo y producción separadas. GitHub Actions verifica compilación, pruebas y análisis. El despliegue queda condicionado a una autorización explícita y a los secretos de cada entorno.

## Fases y criterios de salida

| Fase | Entrega | Prueba de salida |
| --- | --- | --- |
| 1. Auditoría | Inventario, riesgos, entorno reproducible y referencia técnica identificada en el historial de `Fas`. | Check de Django, migraciones limpias y rutas públicas verificadas en copia temporal. |
| 2. Arquitectura | Contratos de dominio, decisiones de diseño, diagramas, estrategia de importación y primera versión del esquema. | Contratos revisados para precio, stock, cuenta y ciclo de vida del pedido. |
| 3. Backend y datos | Django 5.2, PostgreSQL, migraciones, usuarios de Django, perfiles, marcas, catálogo, galería e inventario. | Migración nueva y ensayo de importación con datos ficticios. Pruebas de integridad y deduplicación. |
| 4. API REST | Autenticación, catálogo, filtros, disponibilidad, API versionada, OpenAPI y Swagger. | Pruebas de contrato, paginación, permisos y respuestas de error. |
| 5. Sistema visual | Tipografía, tokens, componentes, navegación, estados y tratamiento del movimiento. | Revisión móvil, teclado, foco, contraste y lectores de pantalla según WCAG 2.2 AA. |
| 6. Tienda | Portada con destacados, novedades y ofertas, catálogo, detalle y comparador de hasta tres motos. | Playwright verifica exploración, filtros, paginación y comparación. Metadata, sitemap, robots, Open Graph y datos Product validados. |
| 7. Carrito y checkout | Carrito para invitados y cuentas, fusión de sesión, direcciones, promociones, cantidades y pedidos transaccionales. | Pruebas de límites de stock, concurrencia en PostgreSQL, reintentos e importes calculados en servidor. |
| 8. Administración | Panel separado con KPIs, CRUD de catálogo, imágenes, inventario, clientes, pedidos, reservas, promociones, pagos y auditoría. | Matriz de permisos y pruebas de trazabilidad para acciones sensibles. |
| 9. Pagos | Webpay Plus de integración para total y abono, cancelación, conciliación, estado e idempotencia. | Operación verificada en ambiente de integración, incluyendo rechazo, reintentos y cancelación. |
| 10. Calidad y seguridad | Pytest, Vitest, Playwright, Ruff, ESLint, Bandit, pip-audit y revisión de cabeceras. Observación pasiva con ZAP en pruebas locales. | Pruebas críticas en verde, dependencias revisadas y evaluación de accesibilidad y Core Web Vitals. |
| 11. Infraestructura | Dockerfiles, Compose, Nginx, CI y escaneo Trivy. | Construcción reproducible y arranque limpio con datos ficticios. |
| 12. Documentación y versión | README operativo, guía de migración, documentación de API y notas de versión. | Instalación desde cero, evidencias de pruebas y creación de etiqueta local para la candidata verificable. |

## Gestión de datos y entregas

1. Integrar el desarrollo en `Fas`. Organizar los módulos de `Backend/` mediante cambios incrementales y verificables.
2. Crear una copia de seguridad privada para cualquier ensayo con datos existentes. Clasificar perfiles válidos, duplicados y colisiones. Las cuentas recuperables deben restablecer su contraseña mediante un flujo de recuperación verificado.
3. Usar una importación de ensayo que cuente registros, compruebe relaciones y reporte conversiones fallidas sin registrar información personal. Acordar una ventana de corte antes de importar datos reales.
4. Retirar plantillas, scripts y activos redundantes cuando sus reemplazos pasen las pruebas funcionales. Conservar el logotipo, imágenes fuente y casos de uso registrados.
5. Reservar `v1.0.0-rc.1` para una candidata que supere los criterios de salida. Publicar la etiqueta, la release y cualquier despliegue tras recibir autorización.

[Instalación de Next.js](https://nextjs.org/docs/app/getting-started/installation) · [Django 5.2 LTS](https://docs.djangoproject.com/en/5.2/releases/5.2/) · [Django REST Framework](https://www.django-rest-framework.org/community/release-notes/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
