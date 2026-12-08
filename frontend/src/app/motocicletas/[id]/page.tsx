import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pesos, type Producto } from "@/lib/catalogo";

export const dynamic = "force-dynamic";
async function productoPorId(id: string): Promise<Producto> {
  if (!/^\d+$/.test(id)) notFound();
  const origen = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";
  const respuesta = await fetch(origen + "/api/v1/productos/" + id + "/", {
    cache: "no-store",
  });
  if (respuesta.status === 404) notFound();
  if (!respuesta.ok) throw new Error("No fue posible consultar la ficha.");
  return respuesta.json() as Promise<Producto>;
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const producto = await productoPorId((await params).id);
  return {
    title: producto.nombre,
    description: producto.descripcion.slice(0, 160),
  };
}
export default async function Ficha({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const producto = await productoPorId((await params).id);
  const especificaciones = [
    ["Cilindraje", producto.cilindraje],
    ["Peso", producto.peso],
    ["Potencia máxima", producto.potencia_maxima],
    ["Torque máximo", producto.torque_maximo],
    ["Tipo de motor", producto.tipo_motor],
  ];
  return (
    <main id="contenido" className="wrap ficha">
      <Link href="/catalogo">Volver al catálogo</Link>
      <article className="catalog">
        <div className="ficha-principal">
          <div className="ficha-imagen">
            {producto.imagen ? (
              <Image
                src={producto.imagen}
                alt={producto.nombre}
                width={900}
                height={650}
                unoptimized
                priority
              />
            ) : (
              <p>Imagen por incorporar</p>
            )}
          </div>
          <div>
            <p className="eyebrow">{producto.categoria.nombre}</p>
            <h1>{producto.nombre}</h1>
            <p className="precio-ficha">{pesos(producto.precio)} CLP</p>
            <p>
              {producto.stock > 0
                ? producto.stock + " unidades disponibles"
                : "Actualmente sin stock"}
            </p>
            <p className="descripcion-producto">{producto.descripcion}</p>
            <a href="#especificaciones" className="outline">
              Consultar especificaciones
            </a>
          </div>
        </div>
        <section id="especificaciones">
          <h2>Ficha técnica</h2>
          <dl className="especificaciones">
            {especificaciones.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt>{nombre}</dt>
                <dd>{valor || "Por confirmar"}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>
    </main>
  );
}
