import { getEmbarqueRequest, deleteEmbarqueRequest } from "../../api/embarques";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import { idDe } from "../../utils/limpiar";
import {
  formatCurrency,
  formatDate,
  getBadgeTipoCarga,
  getColorEstadoEmbarque,
  getTextoEstadoEmbarque,
} from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

const conUnidad = (valor, unidad) =>
  valor === null || valor === undefined ? "" : `${Number(valor).toLocaleString("es-CO")} ${unidad}`;

const nombreDe = (relacion, campo = "nombre") =>
  relacion && typeof relacion === "object" ? relacion[campo] : "";

export default function EmbarqueDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const esInterno = esAdmin || user?.rol === "empleado";
  const { id, registro: embarque, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getEmbarqueRequest,
    eliminar: deleteEmbarqueRequest,
    nombre: "embarque",
    rutaLista: "/embarques",
    describir: (e) => e.numeroGuia,
  });

  const carga = embarque ? getBadgeTipoCarga(embarque.tipoCarga) : null;

  return (
    <PaginaDetalle
      cargando={cargando || !embarque}
      etiqueta="Embarque"
      titulo={embarque?.numeroGuia}
      subtitulo={embarque && `${embarque.origen} → ${embarque.destino}`}
      insignias={
        embarque
          ? [
              { texto: getTextoEstadoEmbarque(embarque.estado), clase: getColorEstadoEmbarque(embarque.estado) },
              { texto: `Carga: ${carga.texto}`, clase: `${carga.badge} border-transparent` },
            ]
          : []
      }
      volverA="/embarques"
      volverTexto="Volver a Embarques"
      rutaEditar={`/embarques/${id}/editar`}
      puedeEditar={esAdmin}
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        embarque
          ? [
              {
                titulo: "Datos generales",
                campos: [
                  { etiqueta: "Número de guía", valor: embarque.numeroGuia },
                  { etiqueta: "Cliente", valor: embarque.cliente },
                  { etiqueta: "Origen", valor: embarque.origen },
                  { etiqueta: "Destino", valor: embarque.destino },
                  { etiqueta: "Fecha de salida", valor: formatDate(embarque.fechaSalida) },
                  {
                    etiqueta: "Llegada estimada",
                    valor: embarque.fechaEstimada ? formatDate(embarque.fechaEstimada) : "",
                  },
                ],
              },
              {
                titulo: "Carga",
                campos: [
                  { etiqueta: "Tipo de carga", valor: carga.texto },
                  { etiqueta: "Peso", valor: conUnidad(embarque.peso, "kg") },
                  { etiqueta: "Volumen", valor: conUnidad(embarque.volumen, "m³") },
                  {
                    etiqueta: "Valor declarado",
                    valor:
                      embarque.valorDeclarado === null || embarque.valorDeclarado === undefined
                        ? ""
                        : formatCurrency(embarque.valorDeclarado),
                  },
                  { etiqueta: "Observaciones", valor: embarque.observaciones, completo: true },
                ],
              },
              {
                titulo: "Asignación",
                campos: [
                  {
                    etiqueta: "Ruta",
                    valor: nombreDe(embarque.rutaId, "idRuta") && `${nombreDe(embarque.rutaId, "idRuta")} · ${nombreDe(embarque.rutaId)}`,
                    enlace: esInterno && `/rutas/${idDe(embarque.rutaId)}`,
                  },
                  {
                    etiqueta: "Embarcación",
                    valor: nombreDe(embarque.embarcacionId),
                    enlace: esInterno && `/embarcaciones/${idDe(embarque.embarcacionId)}`,
                  },
                  {
                    etiqueta: "Almacén",
                    valor: nombreDe(embarque.almacenId),
                    enlace: esInterno && `/almacen/${idDe(embarque.almacenId)}`,
                  },
                  {
                    etiqueta: "Supervisor",
                    valor: nombreDe(embarque.supervisorId),
                    enlace: esAdmin && `/personal/${idDe(embarque.supervisorId)}`,
                  },
                ],
              },
              seccionRegistro(embarque),
            ]
          : []
      }
    />
  );
}
