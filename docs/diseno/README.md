# Propuesta visual de MetalCyclse

Sistema visual de MetalCyclse: fondo de carretera al atardecer, navegación comercial estática, carrusel fotográfico, categorías con fotografías y tarjetas horizontales con efecto glass.

El carrusel incluye reproducción automática, pausa, anterior, siguiente y selección directa. Detiene el temporizador durante el foco, al pasar el puntero o al ocultarse la pestaña. Respeta la preferencia de movimiento reducido.

Esta vista previa estática permite revisar la composición con contenido ilustrativo. La aplicación en `frontend/` implementa el catálogo conectado a Django con precios, disponibilidad y fichas técnicas. Consulta la [guía del catálogo](../catalogo-react.md) para ejecutar la tienda.

## Comprobación

Se revisó en navegador a 1440, 390 y 320 píxeles. Se comprobó el menú móvil, la selección de diapositivas y el control de pausa. El ancho del documento coincidió con el viewport disponible en los tamaños comprobados.

## Vista previa local

Desde la raíz del repositorio.

```powershell
& .\.venv\Scripts\python.exe -m http.server 8765 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8765/docs/diseno/?revision=12 en el navegador.

## Decisiones de diseño

La navegación forma parte del flujo normal del documento y se desplaza con la página. Las tarjetas horizontales priorizan la fotografía y la información de cada modelo. El footer comercial organiza el acceso al catálogo y al contacto. Los precios y datos de contacto requieren confirmación comercial.

## Tecnología de la propuesta

La vista previa utiliza HTML, JavaScript, una hoja de estilos propia y Tailwind CSS compilado localmente para la navegación. La tienda utiliza Next.js, React, TypeScript y Tailwind CSS, con una API Django REST Framework.

## Tarjetas glass

Las tarjetas horizontales utilizan transparencia grafito, desenfoque del fondo, un reflejo suave y bordes translúcidos. El catálogo permite percibir el fondo de carretera. Los navegadores sin backdrop-filter usan una superficie oscura de respaldo.

El panel de categorías utiliza un glass sutil de 12 píxeles de desenfoque, transparencia grafito y borde translúcido. Las fotografías conservan su nitidez. Incluye fondo oscuro de respaldo para navegadores sin soporte de desenfoque.

## Navegación comercial

La cabecera mantiene su posición estática, destaca el logotipo, centra la navegación e incorpora una acción de catálogo en escritorio amplio. La sección activa se indica mediante aria-current y subrayado rojo. En móvil utiliza un botón con texto e icono de menú.

## Compilación de Tailwind

Se usan utilidades prefijadas tw para aislar los estilos de navegación. La compilación omite el reinicio global de Tailwind y limita la base de bordes a la navegación. Se verificaron el menú móvil a 390 píxeles, la ausencia de desbordamiento a 320 píxeles, la navegación activa, el cierre del menú y la posición estática al navegar al catálogo.

La entrada está en tailwind/entrada.css y el resultado compilado en tailwind/navbar.css. Para reconstruirlo desde la raíz.

```powershell
npm.cmd ci --prefix docs/diseno/tailwind
npm.cmd run build --prefix docs/diseno/tailwind
```

[Instalación oficial de Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli)
