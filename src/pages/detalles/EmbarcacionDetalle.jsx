import { getEmbarcacionRequest, deleteEmbarcacionRequest } from "../../api/embarcaciones";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import {
  calcularDiasRestantes,
  formatDate,
  getBadgeInfo,
  getColorEstado,
  getTextoEstado,
} from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

export default function EmbarcacionDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const { id, registro: embarcacion, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getEmbarcacionRequest,
    eliminar: deleteEmbarcacionRequest,
    nombre: "embarcación",
    femenino: true,
    rutaLista: "/embarcaciones",
    describir: (e) => e.nombre,
  });

  const tipo = embarcacion ? getBadgeInfo(embarcacion.tipo) : null;

  return (
    <PaginaDetalle
      cargando={cargando || !embarcacion}
      etiqueta="Embarcación"
      titulo={embarcacion?.nombre}
      subtitulo={embarcacion?.imo && `IMO ${embarcacion.imo}`}
      insignias={
        embarcacion
          ? [
              { texto: getTextoEstado(embarcacion.estado), clase: getColorEstado(embarcacion.estado) },
              { texto: tipo.nombre, clase: `${tipo.color} border-transparent` },
            ]
          : []
      }
      volverA="/embarcaciones"
      volverTexto="Volver a Embarcaciones"
      rutaEditar={`/embarcaciones/${id}/editar`}
      puedeEditar={esAdmin}
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        embarcacion
          ? [
              {
                titulo: "Datos de la embarcación",
                campos: [
                  { etiqueta: "Nombre", valor: embarcacion.nombre },
                  { etiqueta: "Número IMO", valor: embarcacion.imo },
                  { etiqueta: "Tipo", valor: tipo.nombre },
                  { etiqueta: "Capacidad", valor: embarcacion.capacidad },
                  { etiqueta: "Estado", valor: getTextoEstado(embarcacion.estado) },
                  {
                    etiqueta: "Fecha de arribo (ETA)",
                    valor:
                      embarcacion.fecha &&
                      `${formatDate(embarcacion.fecha)} (${calcularDiasRestantes(embarcacion.fecha)})`,
                  },
                ],
              },
              seccionRegistro(embarcacion),
            ]
          : []
      }
    />
  );
}
