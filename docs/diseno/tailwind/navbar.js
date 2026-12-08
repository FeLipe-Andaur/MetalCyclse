const contenedorNavbar = document.getElementById('tailwind-navbar');
const descripciones = {
  editorial: 'Barra de ancho completo, tipografía sobria y enlaces espaciados.',
  categorias: 'Accesos directos a las seis categorías para explorar el catálogo.',
  isla: 'Composición compacta de bordes redondeados y cristal oscuro.',
  comercial: 'Una línea con marca, navegación y acceso al catálogo.',
  deportiva: 'Marca y acción en la cabecera, con una franja de navegación deportiva.',
  central: 'Marca centrada y navegación simétrica en una segunda fila.',
};

function marcarSeccionActiva() {
  const destino = window.location.hash || '#inicio';
  contenedorNavbar.querySelectorAll('nav a').forEach((enlace) => {
    if (enlace.getAttribute('href') === destino) {
      enlace.setAttribute('aria-current', 'location');
    } else {
      enlace.removeAttribute('aria-current');
    }
  });
}

function prepararMenu() {
  const boton = contenedorNavbar.querySelector('[data-menu-toggle]');
  const menu = contenedorNavbar.querySelector('#mobile-nav');
  boton.addEventListener('click', () => {
    menu.hidden = !menu.hidden;
    boton.setAttribute('aria-expanded', String(!menu.hidden));
  });
  menu.querySelectorAll('a').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      menu.hidden = true;
      boton.setAttribute('aria-expanded', 'false');
    });
  });
  contenedorNavbar.querySelectorAll('[data-nav-category]').forEach((enlace) => {
    enlace.addEventListener('click', () => {
      const filtro = [...document.querySelectorAll('[data-category]')].find(
        (boton) => boton.dataset.category === enlace.dataset.navCategory
      );
      filtro?.click();
    });
  });
  marcarSeccionActiva();
}

// Cada alternativa se monta con sus propios eventos para conservar el menú móvil.
document.querySelectorAll('[data-tailwind-navbar]').forEach((boton) => {
  boton.addEventListener('click', () => {
    const opcion = boton.dataset.tailwindNavbar;
    const plantilla = document.getElementById('navbar-' + opcion);
    contenedorNavbar.replaceChildren(plantilla.content.cloneNode(true));
    prepararMenu();
    document.querySelectorAll('[data-tailwind-navbar]').forEach((item) => {
      item.setAttribute('aria-pressed', String(item === boton));
    });
    document.getElementById('tailwind-navbar-description').textContent = descripciones[opcion];
  });
});
window.addEventListener('hashchange', marcarSeccionActiva);
prepararMenu();
