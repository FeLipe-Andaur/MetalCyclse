import Link from "next/link";
export default function NoEncontrado() {
  return (
    <main id="contenido" className="wrap catalog">
      <h1>No encontramos esta motocicleta</h1>
      <Link href="/catalogo" className="primary">
        Volver al catálogo
      </Link>
    </main>
  );
}
