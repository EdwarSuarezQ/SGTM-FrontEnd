import { getPersonalByIdRequest, createPersonalRequest, updatePersonalRequest } from "../../api/personal";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { PUESTOS, DEPARTAMENTOS } from "../../utils/opciones";
import PersonalForm from "../../components/personal/PersonalForm";

const VACIO = {
  nombre: "",
  email: "",
  tipoDocumento: "",
  numeroDocumento: "",
  puesto: "",
  departamento: "",
  estado: "activo",
  rol: 2,
};

export default function PersonalFormulario() {
  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getPersonalByIdRequest,
    crear: createPersonalRequest,
    actualizar: updatePersonalRequest,
    nombre: "empleado",
    rutaLista: "/personal",
    aFormulario: (persona) => ({
      nombre: persona.nombre || "",
      email: persona.email || "",
      tipoDocumento: persona.tipoDocumento ?? "",
      numeroDocumento: persona.numeroDocumento || "",
      puesto: persona.puesto || "",
      departamento: persona.departamento || "",
      estado: persona.estado || "activo",
      rol: persona.usuarioId?.rol || 2,
    }),
    aEnvio: (datos) => ({
      ...datos,
      email: datos.email.trim().toLowerCase(),
      tipoDocumento: Number(datos.tipoDocumento),
      rol: Number(datos.rol),
    }),
  });

  return (
    <PersonalForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
      opcionesPuestos={PUESTOS}
      opcionesDepartamentos={DEPARTAMENTOS}
    />
  );
}
