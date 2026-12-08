import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/components/Carousel";
import { ProductoCard } from "@/components/ProductoCard";
import {
  consultar,
  type Categoria,
  type PaginaProductos,
} from "@/lib/catalogo";

export const dynamic = "force-dynamic";

// Los recursos visuales conservan la identidad de las categorías heredadas.
function imagenCategoria(nombre: string): string {
  const imagenes: Record<string, string> = {
    "Moto Urbana": "Moto_tarjeta4.png",
    "Moto Deportiva": "Moto3.jpg",
    "Moto Adventure": "Moto6.jpeg",
    "Moto Competición": "Moto_tarjeta3.png",
    "Moto Scooter": "Moto_tarjeta4.png",
    "Moto Touring": "Moto5.jpg",
  };
  return "/assets/" + (imagenes[nombre] ?? "fondo_moto.jpg");
}

export default async function Home() {
  const [categorias, productos] = await Promise.all([
    consultar<Categoria[]>("categorias/"),
    consultar<PaginaProductos>("productos/?disponible=true"),
  ]);
  return (
    <main id="contenido" className="wrap">
      <Carousel />
      <div className="intro-strip">
        <span>EXPLORA. ELIGE. RUEDA.</span>
        <p>
          Una moto para tu día a día.
          <br />
          <strong>Una pasión para toda la vida.</strong>
        </p>
        <Link href="/catalogo">Descubre tu estilo</Link>
      </div>
      <section id="categorias" className="categories">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ENCUENTRA TU ESTILO</p>
            <h2>
              El camino cambia.
              <br />
              Tu pasión permanece.
            </h2>
          </div>
          <p>
            Desde tu primera salida por la ciudad
            <br />
            hasta esa ruta que siempre imaginaste.
          </p>
        </div>
        <div className="category-stories">
          {categorias.map((categoria) => (
            <Link
              key={categoria.id}
              className="category-story"
              href={"/catalogo?categoria=" + categoria.id}
            >
              <Image
                src={imagenCategoria(categoria.nombre)}
                alt=""
                fill
                unoptimized
              />
              <div>
                <span>DESCUBRE TU PRÓXIMA RUTA</span>
                <h3>{categoria.nombre}</h3>
                <p>Explorar modelos</p>
              </div>
            </Link>
          ))}
        </div>
        {categorias.length === 0 && (
          <p>Las categorías se incorporarán al catálogo.</p>
        )}
      </section>
      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ELIGE TU PRÓXIMA MOTO</p>
            <h2>Modelos disponibles.</h2>
          </div>
          <Link className="outline" href="/catalogo">
            Ver catálogo completo
          </Link>
        </div>
        <div className="products">
          {productos.results.slice(0, 3).map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
        {productos.results.length === 0 && (
          <p>Por ahora no hay motocicletas disponibles.</p>
        )}
      </section>
      <section className="road">
        <div>
          <p className="eyebrow">EL CAMINO QUE YA CONOCES</p>
          <h2>
            La misma pasión.
            <br />
            Un nuevo horizonte.
          </h2>
          <p>MetalCyclse. Tu historia continúa.</p>
          <Link className="primary" href="/catalogo">
            Encuentra tu próxima moto
          </Link>
        </div>
      </section>
    </main>
  );
}
