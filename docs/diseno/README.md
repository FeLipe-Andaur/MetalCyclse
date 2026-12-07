# Propuesta visual de MetalCyclse

Novena revisión del diseño. Recupera el fondo original de carretera al atardecer y presenta una navbar estática, carrusel fotográfico de tres escenas y categorías con fotografías.

El carrusel incluye reproducción automática, pausa, anterior, siguiente y selección directa. Detiene el temporizador durante el foco, al pasar el puntero o al ocultarse la pestaña. Respeta la preferencia de movimiento reducido.

El catálogo de muestra conserva búsqueda, filtros y apertura de ficha. Su contenido es ilustrativo. Los precios, disponibilidad y datos de contacto siguen pendientes de integración. La implementación final en Next.js corresponde a las fases siguientes.

## Comprobación

Se revisó en navegador a 1440, 390 y 320 píxeles. Se comprobó el menú móvil, la selección de diapositivas y el control de pausa. El ancho del documento coincidió con el viewport disponible en los tamaños comprobados.

## Vista previa local

Desde la raíz del repositorio.

```powershell
& .\.venv\Scripts\python.exe -m http.server 8765 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8765/docs/diseno/?revision=9 en el navegador.

## Decisiones de diseño

El usuario eligió tarjetas horizontales y footer comercial. La navbar conserva su composición visual, pero ahora forma parte del flujo normal del documento y se desplaza con la página. Se retiró el selector temporal de tarjetas. Los precios y datos de contacto siguen pendientes de confirmación.

## Tecnología de la propuesta

La vista previa utiliza HTML, CSS y JavaScript para revisar el diseño. El frontend final previsto utiliza Next.js con React, TypeScript, Tailwind CSS y componentes shadcn/ui. El backend ya utiliza Django 5.2 LTS. La integración del frontend y la API REST siguen pendientes.

## Tarjetas glass

Las tarjetas horizontales utilizan transparencia grafito, desenfoque del fondo, un reflejo suave y bordes translúcidos. El catálogo permite percibir el fondo original. Los navegadores sin backdrop-filter usan una superficie oscura de respaldo.

El panel de categorías utiliza un glass sutil de 12 píxeles de desenfoque, transparencia grafito y borde translúcido. Las fotografías conservan su nitidez. Incluye fondo oscuro de respaldo para navegadores sin soporte de desenfoque.

## Navbar refinada

La cabecera mantiene su posición estática, destaca el logotipo original, centra la navegación e incorpora una acción de catálogo en escritorio amplio. La sección activa se indica mediante aria-current y subrayado rojo. En móvil utiliza un botón con texto e icono de menú. Se retiró la franja temporal de decisiones del diseño para limpiar la composición.
