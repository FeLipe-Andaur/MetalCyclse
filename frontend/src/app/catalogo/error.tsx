"use client";
import Link from "next/link";
export default function ErrorCatalogo({ reset }: { reset: () => void }) {
  return (
    <main id="contenido" className="wrap catalog">
      <h1>No pudimos consultar el catálogo</h1>
      <p>Revisa los filtros o vuelve a intentarlo en un momento.</p>
      <div className="paginacion">
        <button className="primary" onClick={() => reset()}>
          Reintentar
        </button>
        <Link href="/catalogo">Restablecer filtros</Link>
      </div>
    </main>
  );
}
