import { Response } from "express";
import { RequestConComprador } from "../middleware/comprador.js";
import type { RequestConUsuario } from "../middleware/auth.js";
import clientePrisma from "../configuracion/prisma.js";
import { Producto } from "../models/producto.js";
import { FORMATO_CORREO } from "../utils/formatoCorreo.js";
import {
  reacomodarFila,
  iniciarTemporizadorPago,
  expirarTurnoSiVencido,
  limpiarFilasHuerfanas,
  limitarTiempoPago,
  obtenerTiempoLimitePago,
  horariosDelVendedorDeProducto,
  pausarHastaLaApertura,
} from "../services/filaService.js";
import { evaluarAtencionDelVendedor } from "../utils/validarHorario.js";
import {
  MENSAJE_PRODUCTO_YA_VENDIDO,
  ventaVigenteDeProducto,
} from "../services/ventaService.js";

const LIMITE_FILAS_ACTIVAS = 3;

const ESTADOS_EN_FILA = ["activa", "esperando_apertura"];

// Filas en las que el comprador sigue esperando turno: son las que se ven
// en la burbuja y cuentan para el límite de 3.
const ESTADOS_ESPERANDO_TURNO = [...ESTADOS_EN_FILA, "esperando_confirmacion"];

// Incluye las ya pagadas, que siguen ocupando el producto hasta la entrega.
const ESTADOS_OCUPANDO_FILA = [...ESTADOS_ESPERANDO_TURNO, "pagada", "reposo"];

const MOTIVOS_CON_AVISO = [
  "vendido_a_otro",
  "cuenta_cancelada",
  "turno_vencido",
  "comprobante_rechazado",
  "venta_cancelada",
  "producto_eliminado",
];

async function productosDeFilas(filas: any[]) {
  const ids = [
    ...new Set(
      filas
        .map((fila) => String(fila.productoId))
        .filter((id) => /^[0-9a-fA-F]{24}$/.test(id)),
    ),
  ];
  const productos = ids.length
    ? await Producto.find({ _id: { $in: ids } })
    : [];
  return new Map(productos.map((producto) => [String(producto._id), producto]));
}

export async function entrarEnFila(req: RequestConComprador, res: Response) {
  try {
    const { productoId, correo } = req.body;
    const compradorId = req.compradorId as string;

    const correoLimpio =
      typeof correo === "string" ? correo.trim().toLowerCase() : "";

    if (correoLimpio && !FORMATO_CORREO.test(correoLimpio)) {
      return res.status(400).json({ message: "Escribe un correo válido" });
    }

    const producto = await Producto.findById(productoId);
    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    if (await ventaVigenteDeProducto(String(productoId))) {
      return res.status(409).json({ message: MENSAJE_PRODUCTO_YA_VENDIDO });
    }
    if (!producto.activo) {
      return res
        .status(409)
        .json({ message: "Este producto no está disponible por ahora." });
    }

    const horarios = await horariosDelVendedorDeProducto(productoId);
    const evaluacion = evaluarAtencionDelVendedor(
      horarios,
      new Date(),
      limitarTiempoPago(producto.tiempoLimitePago),
    );
    if (!evaluacion.atendiendo) {
      return res.status(400).json({
        message: evaluacion.siguienteApertura
          ? `El vendedor no está en horario de atención. Podrás entrar a la fila en su próxima apertura: ${evaluacion.siguienteApertura}.`
          : "El vendedor no tiene bloques de atención programados por ahora.",
        proximoBloque: evaluacion.siguienteApertura,
      });
    }

    await limpiarFilasHuerfanas(compradorId);

    const yaEstaEnEstaFila = await clientePrisma.cola.findFirst({
      where: {
        productoId,
        compradorId,
        estado: { in: ESTADOS_OCUPANDO_FILA },
      },
    });

    if (yaEstaEnEstaFila) {
      return res
        .status(400)
        .json({ message: "Ya estás en la fila de este producto" });
    }

    const filasActivasDelComprador = await clientePrisma.cola.count({
      where: {
        compradorId,
        estado: { in: ESTADOS_ESPERANDO_TURNO },
      },
    });

    if (filasActivasDelComprador >= LIMITE_FILAS_ACTIVAS) {
      return res.status(400).json({
        message: "Ya estás en 3 filas. Abandona una para continuar",
      });
    }

    const ultimaOcupada = await clientePrisma.cola.findFirst({
      where: {
        productoId,
        estado: { in: ESTADOS_EN_FILA },
      },
      orderBy: { posicion: "desc" },
      select: { posicion: true },
    });

    const posicion = (ultimaOcupada?.posicion ?? 0) + 1;

    const nuevaCola = await clientePrisma.cola.create({
      data: {
        productoId,
        compradorId,
        posicion,
        correo: correoLimpio || null,
      },
    });

    if (posicion === 1) {
      await iniciarTemporizadorPago(nuevaCola);
      await clientePrisma.cola.update({
        where: { id: Number(nuevaCola.id) },
        data: { pagoExpiraEn: nuevaCola.pagoExpiraEn },
      });
    }

    res.status(201).json({ ...nuevaCola, _id: String(nuevaCola.id) });
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al entrar en la fila" });
  }
}

export async function misFilas(req: RequestConComprador, res: Response) {
  try {
    const compradorId = req.compradorId as string;

    await limpiarFilasHuerfanas(compradorId);

    const filas = await clientePrisma.cola.findMany({
      where: { compradorId, estado: { in: ESTADOS_ESPERANDO_TURNO } },
      orderBy: { posicion: "asc" },
    });

    const productos = await productosDeFilas(filas);

    res.json(
      filas.map((fila) => ({
        ...fila,
        _id: String(fila.id),
        productoId: productos.get(String(fila.productoId)) ?? null,
      })),
    );
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al obtener tus filas" });
  }
}

export async function avisosDeFilas(req: RequestConComprador, res: Response) {
  try {
    const compradorId = req.compradorId as string;
    const desde = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const filas = await clientePrisma.cola.findMany({
      where: {
        compradorId,
        estado: { in: ["finalizada", "cancelada"] },
        motivoCierre: { in: MOTIVOS_CON_AVISO },
        updatedAt: { gte: desde },
      },
      orderBy: { updatedAt: "desc" },
    });
    const productos = await productosDeFilas(filas);
    res.json(
      filas.map((fila) => ({
        _id: String(fila.id),
        motivoCierre: fila.motivoCierre,
        cerradaEn: fila.updatedAt,
        producto: productos.get(String(fila.productoId))?.nombre ?? null,
      })),
    );
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al obtener los avisos de tus filas" });
  }
}

export async function salirDeFila(req: RequestConComprador, res: Response) {
  try {
    const compradorId = req.compradorId as string;

    const fila = await clientePrisma.cola.findFirst({
      where: { id: Number(req.params.id), compradorId },
    });

    if (!fila) {
      return res.status(404).json({ message: "Fila no encontrada" });
    }

    await clientePrisma.cola.update({
      where: { id: fila.id },
      data: { estado: "finalizada", motivoCierre: "salio_voluntariamente" },
    });

    await reacomodarFila(fila.productoId, fila.posicion);

    res.json({ message: "Saliste de la fila" });
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al salir de la fila" });
  }
}

export async function estadoDeMiFila(req: RequestConComprador, res: Response) {
  try {
    const compradorId = req.compradorId as string;
    const productoId = String(req.params.productoId);

    const producto = await Producto.findById(productoId);
    if (!producto) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    const horarios = await horariosDelVendedorDeProducto(productoId);
    const evaluacion = evaluarAtencionDelVendedor(
      horarios,
      new Date(),
      limitarTiempoPago(producto.tiempoLimitePago),
    );
    const ventaVigente = await ventaVigenteDeProducto(productoId);
    const compradoPorMi =
      !!ventaVigente && String(ventaVigente.compradorId) === compradorId;
    const datosHorario = {
      vendido: !!ventaVigente && !compradoPorMi,
      compradoPorMi,
      horarioActivo: evaluacion.atendiendo,
      proximoBloque: evaluacion.siguienteApertura,
      avisoAtencion: evaluacion.avisoAtencion,
    };

    const miFila = await clientePrisma.cola.findFirst({
      where: {
        productoId,
        compradorId,
        estado: { in: ESTADOS_EN_FILA },
      },
    });

    if (!miFila) {
      return res.json({
        posicion: null,
        puedePagar: false,
        colaId: null,
        pagoExpiraEn: null,
        expiro: false,
        enFila: false,
        esperandoApertura: false,
        puedeElegirEspera: false,
        ...datosHorario,
      });
    }

    if (miFila.estado === "esperando_apertura") {
      return res.json({
        posicion: miFila.posicion,
        puedePagar: false,
        colaId: miFila.id,
        pagoExpiraEn: null,
        expiro: false,
        enFila: true,
        esperandoApertura: true,
        puedeElegirEspera: false,
        ...datosHorario,
      });
    }

    if (miFila.posicion === 1) {
      if (!miFila.pagoExpiraEn) {
        await iniciarTemporizadorPago(miFila);
        await clientePrisma.cola.update({
          where: { id: miFila.id },
          data: { pagoExpiraEn: miFila.pagoExpiraEn },
        });
      } else if (await expirarTurnoSiVencido(miFila)) {
        return res.json({
          posicion: null,
          puedePagar: false,
          colaId: miFila.id,
          pagoExpiraEn: null,
          expiro: true,
          enFila: false,
          esperandoApertura: false,
          puedeElegirEspera: false,
          mensaje:
            "Se agotó tu tiempo para pagar y perdiste tu turno en la fila",
          ...datosHorario,
        });
      }
    }

    res.json({
      posicion: miFila.posicion,
      puedePagar: miFila.posicion === 1,
      colaId: miFila.id,
      pagoExpiraEn: miFila.pagoExpiraEn ?? null,
      expiro: false,
      enFila: true,
      esperandoApertura: false,
      puedeElegirEspera:
        miFila.posicion === 1 && evaluacion.puedeEsperarApertura,
      ...datosHorario,
    });
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al consultar tu posición" });
  }
}

export async function esperarProximaApertura(
  req: RequestConComprador,
  res: Response,
) {
  try {
    const compradorId = req.compradorId as string;

    const fila = await clientePrisma.cola.findFirst({
      where: { id: Number(req.params.id), compradorId },
    });
    if (!fila) return res.status(404).json({ message: "Fila no encontrada" });

    if (fila.estado !== "activa") {
      return res
        .status(400)
        .json({ message: "Esta fila no está esperando su turno" });
    }

    if (Number(fila.posicion) !== 1) {
      return res.status(400).json({
        message: "Solo puedes esperar la próxima apertura cuando es tu turno",
      });
    }

    const productoId = String(fila.productoId);
    const horarios = await horariosDelVendedorDeProducto(productoId);
    const evaluacion = evaluarAtencionDelVendedor(
      horarios,
      new Date(),
      await obtenerTiempoLimitePago(productoId),
    );

    if (!evaluacion.puedeEsperarApertura) {
      return res.status(400).json({
        message:
          "El vendedor está en horario de atención: paga ahora o abandona la fila.",
      });
    }

    await pausarHastaLaApertura(Number(fila.id));

    res.json({
      message: evaluacion.siguienteApertura
        ? `Guardamos tu lugar. Tu turno se reanudará en la próxima apertura del vendedor (${evaluacion.siguienteApertura}); te avisaremos por correo.`
        : "Guardamos tu lugar hasta la próxima apertura del vendedor.",
      proximoBloque: evaluacion.siguienteApertura,
    });
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al esperar la próxima apertura" });
  }
}

export async function responderEsperaConfirmacion(
  req: RequestConComprador,
  res: Response,
) {
  try {
    const compradorId = req.compradorId as string;
    const { conservarTurno } = req.body;

    const fila = await clientePrisma.cola.findFirst({
      where: { id: Number(req.params.id), compradorId },
    });
    if (!fila) return res.status(404).json({ message: "Fila no encontrada" });

    if (conservarTurno) {
      await clientePrisma.cola.update({
        where: { id: fila.id },
        data: { estado: "activa" },
      });
      return res.json({ message: "Conservaste tu turno, seguirás en espera" });
    }

    await clientePrisma.cola.update({
      where: { id: fila.id },
      data: { estado: "finalizada", motivoCierre: "salio_voluntariamente" },
    });
    await reacomodarFila(fila.productoId, fila.posicion);

    res.json({ message: "Saliste de la fila" });
  } catch (error) {
    console.error("Error real:", error);
    res.status(500).json({ message: "Error al procesar tu respuesta" });
  }
}

const TEXTO_TURNO: Record<string, string> = {
  activa: "Turno de pago en curso",
  esperando_apertura: "Primer lugar esperando tu siguiente bloque",
  esperando_confirmacion: "En pausa mientras confirmas un comprobante",
  pagada: "Pagado: esperando el comprobante",
  reposo: "Comprobante por revisar",
};

export async function filasDelVendedor(req: RequestConUsuario, res: Response) {
  try {
    const vendedorId = String(req.usuarioId ?? "");
    const productos = await Producto.find({ vendedorId })
      .select("nombre imagenes activo")
      .sort({ createdAt: -1 })
      .lean();
    const ids = productos.map((p) => String(p._id));

    const filas = ids.length
      ? await clientePrisma.cola.findMany({
          where: { productoId: { in: ids }, estado: { in: ESTADOS_OCUPANDO_FILA } },
          orderBy: { posicion: "asc" },
          select: { productoId: true, estado: true, posicion: true, pagoExpiraEn: true },
        })
      : [];

    const porProducto = new Map<string, typeof filas>();
    for (const fila of filas) {
      const lista = porProducto.get(String(fila.productoId)) ?? [];
      lista.push(fila);
      porProducto.set(String(fila.productoId), lista);
    }

    const resultado = productos
      .filter((p) => p.activo || porProducto.has(String(p._id)))
      .map((p) => {
        const lista = porProducto.get(String(p._id)) ?? [];
        const primero = lista[0] ?? null;
        return {
          productoId: String(p._id),
          nombre: p.nombre,
          imagen: p.imagenes?.[0] ?? null,
          activo: Boolean(p.activo),
          enEspera: lista.filter((f) => f !== primero && ESTADOS_EN_FILA.includes(f.estado)).length,
          totalEnFila: lista.length,
          estadoFila: primero ? TEXTO_TURNO[primero.estado] ?? primero.estado : "Sin fila",
          pagoExpiraEn: primero?.estado === "activa" ? primero.pagoExpiraEn : null,
        };
      });

    res.json(resultado);
  } catch (error) {
    console.error("Error al obtener las filas del vendedor:", error);
    res.status(500).json({ message: "Error al obtener el estado de tus filas" });
  }
}
