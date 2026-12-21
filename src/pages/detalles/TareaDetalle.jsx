import { getTareaRequest, deleteTareaRequest } from "../../api/tareas";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import { calcularDiasRestantes, formatDate, getEstadoText } from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

const PRIORIDADES = {
  alta: { texto: "Alta", clase: "bg-red-100 text-red-800 border-red-200" },
  media: { texto: "Media", clase: "bg-yellow-100 text-yellow-800 border-yellow-200" },
  baja: { texto: "Baja", clase: "bg-green-100 text-green-800 border-green-200" },
};

const COLORES_ESTADO = {
  pendiente: "bg-gray-100 text-gray-800 border-gray-200",
  "en-progreso": "bg-blue-100 text-blue-800 border-blue-200",
  completada: "bg-green-100 text-green-800 border-green-200",
};

export default function TareaDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const { id, registro: tarea, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getTareaRequest,
    eliminar: deleteTareaRequest,
    nombre: "tarea",
    femenino: true,
    rutaLista: "/tareas",
    describir: (t) => t.titulo,
  });

  const prioridad = tarea && PRIORIDADES[tarea.prioridad];

  return (
    <PaginaDetalle
      cargando={cargando || !tarea}
      etiqueta="Tarea"
      titulo={tarea?.titulo}
      insignias={
        tarea
          ? [
              {
                texto: getEstadoText(tarea.estado),
                clase: COLORES_ESTADO[tarea.estado] || COLORES_ESTADO.pendiente,
              },
              ...(prioridad ? [{ texto: `Prioridad ${prioridad.texto.toLowerCase()}`, clase: prioridad.clase }] : []),
            ]
          : []
      }
      volverA="/tareas"
      volverTexto="Volver a Tareas"
      rutaEditar={`/tareas/${id}/editar`}
      puedeEditar
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        tarea
          ? [
              {
                titulo: "Detalle de la tarea",
                campos: [
                  { etiqueta: "Descripción", valor: tarea.descripcion, completo: true },
                  {
                    etiqueta: "Asignada a",
                    valor: tarea.asignado,
                    enlace: esAdmin && tarea.asignadoId && `/personal/${tarea.asignadoId}`,
                  },
                  { etiqueta: "Departamento", valor: tarea.departamento },
                  {
                    etiqueta: "Fecha límite",
                    valor: tarea.fecha && `${formatDate(tarea.fecha)} (${calcularDiasRestantes(tarea.fecha)})`,
                  },
                  { etiqueta: "Prioridad", valor: prioridad?.texto },
                ],
              },
              seccionRegistro(tarea),
            ]
          : []
      }
    />
  );
}
