"use client";
export default function ErrorGeneral({ reset }: { reset: () => void }) {
  return (
    <main id="contenido" className="wrap catalog">
      <h1>No pudimos cargar esta página</h1>
      <p>Inténtalo de nuevo en un momento.</p>
      <button className="primary" onClick={() => reset()}>
        Reintentar
      </button>
    </main>
  );
}
