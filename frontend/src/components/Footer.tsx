import Link from "next/link";
export function Footer() {
  return (
    <footer id="contacto" className="footer-commercial">
      <div className="wrap footer-content">
        <div>
          <Link href="/" className="brand">
            MetalCyclse
          </Link>
          <p>
            Tu próxima historia empieza
            <br />
            sobre dos ruedas.
          </p>
          <span className="footer-label">PASIÓN QUE NOS MUEVE</span>
        </div>
        <div>
          <h2>Encuentra tu moto</h2>
          <Link href="/catalogo">Catálogo completo</Link>
          <Link href="/#categorias">Explora las categorías</Link>
        </div>
        <div>
          <h2>MetalCyclse</h2>
          <Link href="/">Inicio</Link>
          <Link href="/catalogo?disponible=true">Modelos disponibles</Link>
        </div>
        <div>
          <h2>Conversemos</h2>
          <p>
            ¿Buscas tu próxima moto?
            <br />
            Empieza por encontrar tu estilo.
          </p>
          <Link href="/catalogo" className="footer-action">
            Explorar motocicletas
          </Link>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} MetalCyclse</span>
        <span>Libertad en cada kilómetro.</span>
        <a href="#contenido">Volver arriba</a>
      </div>
    </footer>
  );
}
