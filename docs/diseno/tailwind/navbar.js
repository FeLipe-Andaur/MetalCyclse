const contenedorNavbar = document.getElementById('tailwind-navbar');
const botonMenu = contenedorNavbar.querySelector('[data-menu-toggle]');
const menuMovil = contenedorNavbar.querySelector('#mobile-nav');

// La cabecera comparte el estado de sección entre escritorio y móvil.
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

botonMenu.addEventListener('click', () => {
  menuMovil.hidden = !menuMovil.hidden;
  botonMenu.setAttribute('aria-expanded', String(!menuMovil.hidden));
});
menuMovil.querySelectorAll('a').forEach((enlace) => {
  enlace.addEventListener('click', () => {
    menuMovil.hidden = true;
    botonMenu.setAttribute('aria-expanded', 'false');
  });
});
window.addEventListener('hashchange', marcarSeccionActiva);
marcarSeccionActiva();
