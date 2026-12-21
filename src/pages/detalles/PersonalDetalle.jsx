import { getPersonalByIdRequest, deletePersonalRequest } from "../../api/personal";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import { getColorEstadoPersonal, getEstadoTextPersonal } from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";

const TIPOS_DOCUMENTO = {
  1: "Cédula de Ciudadanía",
  2: "Tarjeta de Identidad",
  3: "Cédula de Extranjería",
  4: "Pasaporte",
};

const ROLES = { 1: "Administrador", 2: "Empleado", 3: "Cliente" };

export default function PersonalDetalle() {
  const { id, registro: persona, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getPersonalByIdRequest,
    eliminar: deletePersonalRequest,
    nombre: "empleado",
    rutaLista: "/personal",
    describir: (p) => p.nombre,
  });

  const cuenta = persona?.usuarioId;

  return (
    <PaginaDetalle
      cargando={cargando || !persona}
      etiqueta="Empleado"
      titulo={persona?.nombre}
      subtitulo={persona && `${persona.puesto} · ${persona.departamento}`}
      insignias={
        persona
          ? [{ texto: getEstadoTextPersonal(persona.estado), clase: getColorEstadoPersonal(persona.estado) }]
          : []
      }
      volverA="/personal"
      volverTexto="Volver a Personal"
      rutaEditar={`/personal/${id}/editar`}
      puedeEditar
      puedeEliminar
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        persona
          ? [
              {
                titulo: "Datos personales",
                campos: [
                  { etiqueta: "Nombre", valor: persona.nombre },
                  { etiqueta: "Correo electrónico", valor: persona.email },
                  { etiqueta: "Tipo de documento", valor: TIPOS_DOCUMENTO[persona.tipoDocumento] },
                  { etiqueta: "Número de documento", valor: persona.numeroDocumento },
                ],
              },
              {
                titulo: "Puesto y acceso",
                campos: [
                  { etiqueta: "Puesto", valor: persona.puesto },
                  { etiqueta: "Departamento", valor: persona.departamento },
                  { etiqueta: "Estado", valor: getEstadoTextPersonal(persona.estado) },
                  {
                    etiqueta: "Rol en el sistema",
                    valor: cuenta && typeof cuenta === "object" ? ROLES[cuenta.rol] : "",
                  },
                ],
              },
              seccionRegistro(persona),
            ]
          : []
      }
    />
  );
}
