import { getRutaRequest, deleteRutaRequest } from "../../api/rutas";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import {
  getColorEstadoRuta,
  getColorTipoRuta,
  getEstadoTextRuta,
  getTipoTextRuta,
} from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

const lugar = (...partes) => partes.filter(Boolean).join(", ");

export default function RutaDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const { id, registro: ruta, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getRutaRequest,
    eliminar: deleteRutaRequest,
    nombre: "ruta",
    femenino: true,
    rutaLista: "/rutas",
    describir: (r) => r.nombre,
  });

  return (
    <PaginaDetalle
      cargando={cargando || !ruta}
      etiqueta={ruta ? `Ruta ${ruta.idRuta}` : "Ruta"}
      titulo={ruta?.nombre}
      subtitulo={ruta && `${ruta.origen} → ${ruta.destino}`}
      insignias={
        ruta
          ? [
              { texto: getEstadoTextRuta(ruta.estado), clase: getColorEstadoRuta(ruta.estado) },
              { texto: getTipoTextRuta(ruta.tipo), clase: getColorTipoRuta(ruta.tipo) },
            ]
          : []
      }
      volverA="/rutas"
      volverTexto="Volver a Rutas"
      rutaEditar={`/rutas/${id}/editar`}
      puedeEditar={esAdmin}
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        ruta
          ? [
              {
                titulo: "Trayecto",
                campos: [
                  { etiqueta: "Origen", valor: lugar(ruta.origen, ruta.estadoOrigen, ruta.paisOrigen) },
                  { etiqueta: "Destino", valor: lugar(ruta.destino, ruta.estadoDestino, ruta.paisDestino) },
                  { etiqueta: "Distancia", valor: ruta.distancia },
                  { etiqueta: "Duración", valor: ruta.duracion },
                ],
              },
              {
                titulo: "Operación",
                campos: [
                  { etiqueta: "Código", valor: ruta.idRuta },
                  { etiqueta: "Tipo", valor: getTipoTextRuta(ruta.tipo) },
                  { etiqueta: "Estado", valor: getEstadoTextRuta(ruta.estado) },
                  { etiqueta: "Viajes al año", valor: ruta.viajesAnio },
                ],
              },
              seccionRegistro(ruta),
            ]
          : []
      }
    />
  );
}
