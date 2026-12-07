# Propuesta visual de MetalCyclse

Cuarta revisión del diseño. Recupera el fondo original de carretera al atardecer y presenta una navbar fija al desplazarse, carrusel fotográfico de tres escenas y categorías con fotografías.

El carrusel incluye reproducción automática, pausa, anterior, siguiente y selección directa. Detiene el temporizador durante el foco, al pasar el puntero o al ocultarse la pestaña. Respeta la preferencia de movimiento reducido.

El catálogo de muestra conserva búsqueda, filtros y apertura de ficha. Su contenido es ilustrativo. Los precios, disponibilidad y datos de contacto siguen pendientes de integración. La implementación final en Next.js corresponde a las fases siguientes.

## Comprobación

Se revisó en navegador a 1440, 390 y 320 píxeles. Se comprobó el menú móvil, la selección de diapositivas y el control de pausa. El ancho del documento coincidió con el viewport disponible en los tamaños comprobados.

## Vista previa local

Desde la raíz del repositorio.

```powershell
& .\.venv\Scripts\python.exe -m http.server 8765 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8765/docs/diseno/?revision=4#opciones-footer en el navegador.

## Decisiones de diseño

La navbar flotante fue elegida por el usuario. La cuarta revisión incorpora footers Comercial, Marca protagonista y Compacto con selector junto al pie de página. Se comprobaron los tres cambios de selección y se revisaron las alternativas de marca y compacto a 390 píxeles, sin desbordamiento horizontal. Los datos de contacto siguen pendientes de confirmación.

## Tecnología de la propuesta

La vista previa utiliza HTML, CSS y JavaScript para revisar el diseño. El frontend final previsto utiliza Next.js con React, TypeScript, Tailwind CSS y componentes shadcn/ui. El backend ya utiliza Django 5.2 LTS. La integración del frontend y la API REST siguen pendientes.
