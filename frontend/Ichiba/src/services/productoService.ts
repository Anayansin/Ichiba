import api from "./api";

export type Producto = {
  _id: string;
  // Solo en "mis productos": en_proceso = vendido y en entrega,
  // vendido = entregado y con el pago liberado.
  estadoVenta?: "en_proceso" | "vendido" | null;
  nombre: string;
  precio: number;
  imagenes: string[];
  categoria: string;
  descripcion: string;
  vendedor: string;
  vendedorId: string;
  datosDeEnvio?: string;
  condicion?: string;
  condicionUso?: string;
  metodoEntrega?: string;
  horarioEntregaInicio?: string;
  horarioEntregaFin?: string;
  tiempoLimitePago?: number;
  activo: boolean;
  vendedorAtendiendo?: boolean;
  proximoBloqueVendedor?: string | null;
};

export type NuevoProducto = {
  nombre: string;
  precio: number;
  imagenes: string[];
  categoria: string;
  descripcion: string;
  datosDeEnvio?: string;
  condicion?: string;
  metodoEntrega?: string;
  horarioEntregaInicio?: string;
  horarioEntregaFin?: string;
  tiempoLimitePago?: number;
};

export type FiltroProductos = {
  q?: string;
  categoria?: string;
  vendedorId?: string;
  precioMin?: number;
  precioMax?: number;
};

export type PaginaProductos = {
  productos: Producto[];
  pagina: number;
  porPagina: number;
  total: number;
  totalPaginas: number;
  hayMas: boolean;
};

function parametrosDeFiltro(filtro: FiltroProductos) {
  return Object.fromEntries(
    Object.entries(filtro).filter(
      ([, valor]) => valor !== undefined && valor !== null && valor !== "",
    ),
  );
}

export async function fetchProductos(
  filtro: FiltroProductos = {},
): Promise<Producto[]> {
  const response = await api.get("/productos", {
    params: parametrosDeFiltro(filtro),
  });
  return response.data;
}

export async function fetchProductosPaginados(
  filtro: FiltroProductos = {},
  pagina = 1,
  porPagina = 12,
): Promise<PaginaProductos> {
  const response = await api.get("/productos", {
    params: {
      ...parametrosDeFiltro(filtro),
      pagina,
      porPagina,
    },
  });
  return response.data;
}

export async function fetchProductoPorId(id: string): Promise<Producto> {
  const response = await api.get(`/productos/${id}`);
  return response.data;
}

export async function crearProducto(formData: FormData): Promise<Producto> {
  const response = await api.post("/productos", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function fetchMisProductos(): Promise<Producto[]> {
  const response = await api.get("/productos/mios/lista");
  return response.data;
}

export async function actualizarProducto(
  id: string,
  formData: FormData,
): Promise<Producto> {
  const response = await api.put(`/productos/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

export async function cambiarEstadoProducto(id: string): Promise<Producto> {
  const response = await api.patch(`/productos/${id}/estado`);
  return response.data;
}

export async function eliminarProducto(id: string) {
  const response = await api.delete(`/productos/${id}`);
  return response.data;
}

export async function fetchCategoriaPopular(): Promise<{
  categoria: string | null;
  totalInteres: number;
}> {
  const response = await api.get("/productos/estadisticas/categoria-popular");
  return response.data;
}
