// Estos modelos ilustran la composición visual con los recursos originales del proyecto.
const modelos = [
  { nombre: 'R15 V4', categoria: 'Deportivas', imagen: 'R15v4 Red.png' },
  { nombre: 'R7', categoria: 'Deportivas', imagen: 'R7 Azul.png' },
  { nombre: 'FZ 25', categoria: 'Urbanas', imagen: 'FZ-25 A.png' },
  { nombre: 'Adventure', categoria: 'Adventure', imagen: 'Adventure1.png' },
  { nombre: 'YZ 250X', categoria: 'Competición', imagen: 'YZ-250X.png' },
  { nombre: 'Scooter', categoria: 'Scooter', imagen: 'Scooter1.png' },
  { nombre: 'Touring', categoria: 'Touring', imagen: 'Touring1.png' },
];
let categoria = 'Todas';
const busqueda = document.getElementById('busqueda');
const lista = document.getElementById('productos');
const detalle = document.getElementById('detalle');
const imagenUrl = (modelo) => '../../Backend/app/static/app/img/' + encodeURIComponent(modelo.imagen);

function abrirFicha(modelo) {
  const contenido = document.getElementById('detalle-contenido');
  contenido.replaceChildren();
  const imagen = document.createElement('img');
  imagen.src = imagenUrl(modelo);
  imagen.alt = modelo.nombre;
  const titulo = document.createElement('h2');
  titulo.textContent = modelo.nombre;
  const texto = document.createElement('p');
  texto.textContent = 'Vista previa de la ficha · ' + modelo.categoria + '. Precio, stock y especificaciones se conectarán al catálogo del backend.';
  contenido.append(imagen, titulo, texto);
  detalle.showModal();
}

function mostrar() {
  const encontrados = modelos.filter((modelo) =>
    (categoria === 'Todas' || modelo.categoria === categoria) &&
    modelo.nombre.toLocaleLowerCase('es').includes(busqueda.value.trim().toLocaleLowerCase('es'))
  );
  lista.replaceChildren();
  for (const modelo of encontrados) {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'product';
    tarjeta.innerHTML = `<div class="product-photo"><img loading="lazy" src="${imagenUrl(modelo)}" alt="${modelo.nombre}"></div><div class="product-body"><div class="product-meta"><span>METALCYCLSE</span><span>${modelo.categoria.toUpperCase()}</span></div><h3>${modelo.nombre}</h3><div class="product-bottom"><p>Precio por confirmar</p><button type="button">Ver modelo</button></div></div>`;
    tarjeta.querySelector('button').addEventListener('click', () => abrirFicha(modelo));
    lista.append(tarjeta);
  }
  document.getElementById('resultados').textContent = encontrados.length + ' modelos en esta propuesta';
  document.getElementById('vacio').hidden = encontrados.length > 0;
}
document.querySelectorAll('[data-category]').forEach((boton) => {
  boton.addEventListener('click', () => {
    categoria = boton.dataset.category;
    document.querySelectorAll('[data-category]').forEach((item) => {
      item.classList.toggle('active', item === boton);
      item.setAttribute('aria-pressed', String(item === boton));
    });
    mostrar();
  });
});
busqueda.addEventListener('input', mostrar);
document.querySelector('.cerrar').addEventListener('click', () => detalle.close());
document.querySelector('.menu').addEventListener('click', (evento) => {
  const menu = document.getElementById('mobile-nav');
  menu.hidden = !menu.hidden;
  evento.currentTarget.setAttribute('aria-expanded', String(!menu.hidden));
});
mostrar();
