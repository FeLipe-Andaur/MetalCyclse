# Propuesta visual de MetalCyclse

Duodécima revisión del diseño. Recupera el fondo original de carretera al atardecer y presenta una navbar estática, carrusel fotográfico de tres escenas y categorías con fotografías.

El carrusel incluye reproducción automática, pausa, anterior, siguiente y selección directa. Detiene el temporizador durante el foco, al pasar el puntero o al ocultarse la pestaña. Respeta la preferencia de movimiento reducido.

El catálogo de muestra conserva búsqueda, filtros y apertura de ficha. Su contenido es ilustrativo. Los precios, disponibilidad y datos de contacto siguen pendientes de integración. La implementación final en Next.js corresponde a las fases siguientes.

## Comprobación

Se revisó en navegador a 1440, 390 y 320 píxeles. Se comprobó el menú móvil, la selección de diapositivas y el control de pausa. El ancho del documento coincidió con el viewport disponible en los tamaños comprobados.

## Vista previa local

Desde la raíz del repositorio.

```powershell
& .\.venv\Scripts\python.exe -m http.server 8765 --bind 127.0.0.1
```

Abrir http://127.0.0.1:8765/docs/diseno/?revision=12 en el navegador.

## Decisiones de diseño

El usuario eligió tarjetas horizontales y footer comercial. La navbar conserva su composición visual, pero ahora forma parte del flujo normal del documento y se desplaza con la página. Se retiró el selector temporal de tarjetas. Los precios y datos de contacto siguen pendientes de confirmación.

## Tecnología de la propuesta

La vista previa utiliza HTML y JavaScript. Desde la décima revisión, las alternativas de navbar usan Tailwind CSS 4.3.5 compilado localmente. El resto de las secciones utiliza la hoja de estilos de la propuesta. El frontend final previsto utiliza Next.js con React, TypeScript, Tailwind CSS y componentes shadcn/ui. El backend ya utiliza Django 5.2 LTS. La integración del frontend y la API REST siguen pendientes.

## Tarjetas glass

Las tarjetas horizontales utilizan transparencia grafito, desenfoque del fondo, un reflejo suave y bordes translúcidos. El catálogo permite percibir el fondo original. Los navegadores sin backdrop-filter usan una superficie oscura de respaldo.

El panel de categorías utiliza un glass sutil de 12 píxeles de desenfoque, transparencia grafito y borde translúcido. Las fotografías conservan su nitidez. Incluye fondo oscuro de respaldo para navegadores sin soporte de desenfoque.

## Navbar refinada

La cabecera mantiene su posición estática, destaca el logotipo original, centra la navegación e incorpora una acción de catálogo en escritorio amplio. La sección activa se indica mediante aria-current y subrayado rojo. En móvil utiliza un botón con texto e icono de menú. Se retiró la franja temporal de decisiones del diseño para limpiar la composición.

## Alternativas de navbar con Tailwind

El selector superior ofrece Comercial, Deportiva y Marca central. Se usan utilidades prefijadas tw para aislar los estilos de navegación. La compilación omite el reinicio global de Tailwind e incorpora una base de bordes limitada al selector y la navbar. Se verificó el cambio de alternativas en escritorio, el menú móvil a 390 píxeles y la ausencia de desbordamiento a 320 píxeles. La navegación activa, el cierre del menú y la posición estática se comprobaron al navegar al catálogo.

La entrada está en tailwind/entrada.css y el resultado compilado en tailwind/navbar.css. Para reconstruirlo desde la raíz.

```powershell
npm.cmd ci --prefix docs/diseno/tailwind
npm.cmd run build --prefix docs/diseno/tailwind
```

[Instalación oficial de Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli)

## Opciones adicionales

La undécima revisión añade Editorial, Acceso por categorías e Isla al comparador. La primera ocupa el ancho completo, la segunda conecta directamente con los filtros de las seis categorías y la tercera utiliza una barra contenida de cristal oscuro. Todas permanecen estáticas durante el desplazamiento. Se verificó el acceso a Urbanas desde la navbar y el menú móvil de Isla a 390 píxeles, sin desbordamiento horizontal.

Estas alternativas están implementadas en HTML con Tailwind y JavaScript. La conversión a componentes React dentro de Next.js forma parte de la integración del diseño aprobado.

## Diseño elegido

El usuario eligió la navbar Comercial de Tailwind. Se retiraron el selector de alternativas, sus plantillas y eventos de comparación. La navbar es estática y mantiene el menú móvil y la sección activa. Se conservan las tarjetas horizontales glass, el glass en categorías y el footer comercial.
