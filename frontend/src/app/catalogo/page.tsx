import Link from "next/link";
import {
  consultar,
  parametrosValidos,
  type Categoria,
  type PaginaProductos,
  type ParametrosCatalogo,
} from "@/lib/catalogo";
import { ProductoCard } from "@/components/ProductoCard";

export const dynamic = "force-dynamic";
export const metadata = { title: "Catálogo de motocicletas" };

export default async function Catalogo({
  searchParams,
}: {
  searchParams: Promise<ParametrosCatalogo>;
}) {
  const consulta = parametrosValidos(await searchParams);
  const [categorias, pagina] = await Promise.all([
    consultar<Categoria[]>("categorias/"),
    consultar<PaginaProductos>("productos/?" + consulta.toString()),
  ]);
  const numero = Number(consulta.get("page") ?? 1);
  const paginas = Math.ceil(pagina.count / 12);
  function enlacePagina(page: number) {
    const siguiente = new URLSearchParams(consulta);
    siguiente.set("page", String(page));
    return "/catalogo?" + siguiente.toString();
  }
  return (
    <main id="contenido" className="wrap pagina-catalogo">
      <section className="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">ELIGE TU PRÓXIMA MOTO</p>
            <h1>Encuentra esa conexión.</h1>
          </div>
        </div>
        <form action="/catalogo" className="filtros">
          <label>
            Buscar modelo
            <input
              name="buscar"
              defaultValue={consulta.get("buscar") ?? ""}
              placeholder="Nombre o descripción"
            />
          </label>
          <label>
            Categoría
            <select
              name="categoria"
              defaultValue={consulta.get("categoria") ?? ""}
            >
              <option value="">Todas</option>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>
          </label>
          <label>
            Precio mínimo
            <input
              type="number"
              name="precio_minimo"
              min="0"
              defaultValue={consulta.get("precio_minimo") ?? ""}
            />
          </label>
          <label>
            Precio máximo
            <input
              type="number"
              name="precio_maximo"
              min="0"
              defaultValue={consulta.get("precio_maximo") ?? ""}
            />
          </label>
          <label>
            Ordenar
            <select
              name="orden"
              defaultValue={consulta.get("orden") ?? "nombre"}
            >
              <option value="nombre">Nombre</option>
              <option value="precio">Menor precio</option>
              <option value="-precio">Mayor precio</option>
            </select>
          </label>
          <label>
            Disponibilidad
            <select
              name="disponible"
              defaultValue={consulta.get("disponible") ?? ""}
            >
              <option value="">Todas</option>
              <option value="true">Con stock</option>
              <option value="false">Sin stock</option>
            </select>
          </label>
          <button className="primary" type="submit">
            Aplicar filtros
          </button>
          <Link href="/catalogo">Limpiar filtros</Link>
        </form>
        <p className="resultados">{pagina.count} motocicletas</p>
        <div className="products">
          {pagina.results.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
          ))}
        </div>
        {pagina.count === 0 && (
          <p>No hay motocicletas que coincidan con tu búsqueda.</p>
        )}
        {paginas > 1 && (
          <nav className="paginacion" aria-label="Páginas del catálogo">
            {numero > 1 && (
              <Link className="outline" href={enlacePagina(numero - 1)}>
                Anterior
              </Link>
            )}
            <span>
              Página {numero} de {paginas}
            </span>
            {numero < paginas && (
              <Link className="outline" href={enlacePagina(numero + 1)}>
                Siguiente
              </Link>
            )}
          </nav>
        )}
      </section>
    </main>
  );
}
