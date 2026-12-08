import "server-only";

export type Categoria = { id: number; nombre: string };
export type Producto = {
  id: number;
  nombre: string;
  categoria: Categoria;
  descripcion: string;
  precio: number;
  stock: number;
  imagen: string | null;
  cilindraje: string;
  peso: string;
  potencia_maxima: string;
  torque_maximo: string;
  tipo_motor: string;
};
export type PaginaProductos = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Producto[];
};
export type ParametrosCatalogo = Record<string, string | string[] | undefined>;

const origen = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";

export async function consultar<T>(ruta: string): Promise<T> {
  const respuesta = await fetch(origen + "/api/v1/" + ruta, {
    cache: "no-store",
  });
  if (!respuesta.ok) throw new Error("No fue posible consultar el catálogo.");
  return respuesta.json() as Promise<T>;
}

export function parametrosValidos(
  parametros: ParametrosCatalogo,
): URLSearchParams {
  const consulta = new URLSearchParams();
  const permitidos = [
    "buscar",
    "categoria",
    "precio_minimo",
    "precio_maximo",
    "disponible",
    "orden",
    "page",
  ];
  for (const clave of permitidos) {
    const valor = parametros[clave];
    if (typeof valor === "string" && valor) consulta.set(clave, valor);
  }
  return consulta;
}

export function pesos(valor: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0,
  }).format(valor);
}
