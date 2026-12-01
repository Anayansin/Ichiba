import type { ChangeEvent } from "react";
import "./ZonaSubirFotos.css";

type Props = {
  onSeleccion: (evento: ChangeEvent<HTMLInputElement>) => void;
  cantidad: number;
  maximo: number;
  titulo?: string;
};

// Recuadro grande y claramente clickeable para elegir las fotos de una
// publicación. Toda el área abre el selector de archivos.
function ZonaSubirFotos({
  onSeleccion,
  cantidad,
  maximo,
  titulo = "Sube las fotos",
}: Props) {
  const restantes = Math.max(0, maximo - cantidad);
  const lleno = restantes === 0;

  return (
    <label className={`zona-fotos${lleno ? " zona-fotos--llena" : ""}`}>
      <input
        type="file"
        accept="image/png, image/jpeg"
        multiple
        onChange={(evento) => {
          onSeleccion(evento);
          evento.target.value = "";
        }}
        disabled={lleno}
        hidden
      />
      <svg
        className="zona-fotos__icono"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M4 8h3l1.6-2.4A1.5 1.5 0 0 1 9.85 5h4.3a1.5 1.5 0 0 1 1.25.6L17 8h3a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9.5A1.5 1.5 0 0 1 4 8Z" />
        <circle cx="12" cy="13.5" r="3.6" />
      </svg>
      <span className="zona-fotos__titulo">
        {lleno ? "Ya agregaste todas las fotos" : titulo}
      </span>
      <span className="zona-fotos__detalle">
        PNG o JPG · {cantidad} de {maximo} fotos
      </span>
      {!lleno && <span className="zona-fotos__boton">Elegir fotos</span>}
    </label>
  );
}

export default ZonaSubirFotos;
