import { getAlmacenRequest, deleteAlmacenRequest } from "../../api/almacenes";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import {
  calcularDiasRestantes,
  formatDate,
  getColorEstadoAlmacen,
  getColorOcupacion,
  getTextoEstadoAlmacen,
} from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

function Ocupacion({ porcentaje }) {
  return (
    <span className="flex items-center gap-3">
      <span className="block w-40 bg-gray-200 rounded-full h-2">
        <span
          className={`block h-2 rounded-full ${getColorOcupacion(porcentaje)}`}
          style={{ width: `${Math.min(porcentaje, 100)}%` }}
        />
      </span>
      {porcentaje}%
    </span>
  );
}

export default function AlmacenDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const { id, registro: almacen, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getAlmacenRequest,
    eliminar: deleteAlmacenRequest,
    nombre: "almacén",
    rutaLista: "/almacen",
    describir: (a) => a.nombre,
  });

  return (
    <PaginaDetalle
      cargando={cargando || !almacen}
      etiqueta="Almacén"
      titulo={almacen?.nombre}
      subtitulo={almacen?.ubicacion}
      insignias={
        almacen
          ? [{ texto: getTextoEstadoAlmacen(almacen.estado), clase: getColorEstadoAlmacen(almacen.estado) }]
          : []
      }
      volverA="/almacen"
      volverTexto="Volver a Almacenes"
      rutaEditar={`/almacen/${id}/editar`}
      puedeEditar={esAdmin}
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        almacen
          ? [
              {
                titulo: "Datos del almacén",
                campos: [
                  { etiqueta: "Nombre", valor: almacen.nombre },
                  { etiqueta: "Ubicación", valor: almacen.ubicacion },
                  {
                    etiqueta: "Capacidad",
                    valor: `${Number(almacen.capacidad || 0).toLocaleString("es-CO")} unidades`,
                  },
                  { etiqueta: "Ocupación", valor: <Ocupacion porcentaje={almacen.ocupacion ?? 0} /> },
                  { etiqueta: "Estado", valor: getTextoEstadoAlmacen(almacen.estado) },
                  {
                    etiqueta: "Próximo mantenimiento",
                    valor:
                      almacen.proximoMantenimiento &&
                      `${formatDate(almacen.proximoMantenimiento)} (${calcularDiasRestantes(almacen.proximoMantenimiento)})`,
                  },
                ],
              },
              seccionRegistro(almacen),
            ]
          : []
      }
    />
  );
}
