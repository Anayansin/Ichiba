import clientePrisma from "../configuracion/prisma.js";
import { Producto } from "../models/producto.js";
import { Promocional } from "../models/Promocional.js";
import {
  PRODUCTOS_DEMO,
  PROMOCIONALES_DEMO,
} from "../datos/catalogoDemo.js";
import { ErrorBackoffice } from "./errorBackoffice.js";

export type VendedorCatalogo = {
  id: number;
  nombreCompleto: string;
  correo: string;
};

export async function vendedoresParaCatalogo(): Promise<VendedorCatalogo[]> {
  const usuarios = await clientePrisma.usuario.findMany({
    where: { tipo: "vendedor", estadoCuenta: "activa" },
    select: { id: true, nombreCompleto: true, correo: true },
  });
  return usuarios
    .map((u) => ({
      id: Number(u.id),
      nombreCompleto: String(u.nombreCompleto),
      correo: String(u.correo),
    }))
    .sort((a, b) => a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
}

// Publica el catálogo de demostración en la cuenta del vendedor elegido.
// Si un artículo con el mismo nombre ya existe en esa cuenta, se omite, así
// que volver a cargarlo no crea duplicados.
export async function cargarCatalogoDemo(vendedorId: number) {
  if (!Number.isInteger(vendedorId) || vendedorId <= 0) {
    throw new ErrorBackoffice(400, "Elige un vendedor válido");
  }

  const vendedor = await clientePrisma.usuario.findUnique({
    where: { id: vendedorId },
    select: { id: true, nombreCompleto: true, tipo: true, estadoCuenta: true },
  });
  if (!vendedor || vendedor.tipo !== "vendedor") {
    throw new ErrorBackoffice(404, "Vendedor no encontrado");
  }
  if (vendedor.estadoCuenta !== "activa") {
    throw new ErrorBackoffice(400, "La cuenta de ese vendedor no está activa");
  }

  const idTexto = String(vendedor.id);
  const nombreVendedor = String(vendedor.nombreCompleto);

  const [productosExistentes, promocionalesExistentes] = await Promise.all([
    Producto.find({ vendedorId: idTexto }).select("nombre").lean(),
    Promocional.find({ vendedorId: idTexto }).select("nombre").lean(),
  ]);
  const nombresProductos = new Set(productosExistentes.map((p) => p.nombre));
  const nombresPromocionales = new Set(
    promocionalesExistentes.map((p) => p.nombre),
  );

  const productosNuevos = PRODUCTOS_DEMO.filter(
    (p) => !nombresProductos.has(p.nombre),
  ).map((p) => ({
    nombre: p.nombre,
    precio: p.precio,
    categoria: p.categoria,
    descripcion: p.descripcion,
    condicion: p.condicion,
    condicionUso: p.condicion,
    metodoEntrega: p.metodoEntrega,
    horarioEntregaInicio: "09:00",
    horarioEntregaFin: "19:00",
    tiempoLimitePago: 60,
    imagenes: [`/uploads/cat-${p.clave}.jpg`],
    vendedorId: idTexto,
    vendedor: nombreVendedor,
    activo: true,
  }));

  const promocionalesNuevos = PROMOCIONALES_DEMO.filter(
    (p) => !nombresPromocionales.has(p.nombre),
  ).map((p) => ({
    nombre: p.nombre,
    categoria: p.categoria,
    descripcion: p.descripcion,
    condicionUso: p.condicionUso,
    precio: p.precio,
    coberturaEnvio: p.coberturaEnvio,
    imagenes: [`/uploads/cat-${p.clave}.jpg`],
    chatHabilitado: true,
    zonaComentariosHabilitada: true,
    vendedorId: idTexto,
    vendedor: nombreVendedor,
    activo: true,
  }));

  if (productosNuevos.length) await Producto.insertMany(productosNuevos);
  if (promocionalesNuevos.length) {
    await Promocional.insertMany(promocionalesNuevos);
  }

  return {
    vendedor: nombreVendedor,
    productosCreados: productosNuevos.length,
    promocionalesCreados: promocionalesNuevos.length,
    productosOmitidos: PRODUCTOS_DEMO.length - productosNuevos.length,
    promocionalesOmitidos:
      PROMOCIONALES_DEMO.length - promocionalesNuevos.length,
  };
}
