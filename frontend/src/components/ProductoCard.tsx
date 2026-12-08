import Image from "next/image";
import Link from "next/link";
import { pesos, type Producto } from "@/lib/catalogo";

export function ProductoCard({ producto }: { producto: Producto }) {
  return (
    <article className="product">
      <Link
        href={"/motocicletas/" + producto.id}
        className="product-photo"
        aria-label={"Ver " + producto.nombre}
      >
        {producto.imagen ? (
          <Image
            src={producto.imagen}
            alt={producto.nombre}
            width={600}
            height={400}
            unoptimized
          />
        ) : (
          <span>Imagen por incorporar</span>
        )}
      </Link>
      <div className="product-body">
        <div className="product-meta">
          <span>{producto.categoria.nombre}</span>
          <span>{producto.stock > 0 ? "Disponible" : "Sin stock"}</span>
        </div>
        <h3>
          <Link href={"/motocicletas/" + producto.id}>{producto.nombre}</Link>
        </h3>
        <p className="resumen-tecnico">
          {producto.cilindraje} · {producto.tipo_motor}
        </p>
        <div className="product-bottom">
          <p className="precio-real">
            {pesos(producto.precio)} <small>CLP</small>
          </p>
          <Link href={"/motocicletas/" + producto.id} className="primary">
            Ver ficha técnica
          </Link>
        </div>
      </div>
    </article>
  );
}
