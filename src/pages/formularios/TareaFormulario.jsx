import { useEffect, useState } from "react";
import { useAuth } from "../../context/useAuth";
import { getTareaRequest, createTareaRequest, updateTareaRequest } from "../../api/tareas";
import { getPersonalRequest } from "../../api/personal";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { aFechaInput } from "../../utils/fechas";
import TareasForm from "../../components/tareas/TareasForm";

const VACIO = {
  titulo: "",
  descripcion: "",
  estado: "pendiente",
  prioridad: "media",
  fecha: "",
  asignado: "",
  asignadoId: "",
  departamento: "",
};

export default function TareaFormulario() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const [personal, setPersonal] = useState([]);

  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getTareaRequest,
    crear: createTareaRequest,
    actualizar: updateTareaRequest,
    nombre: "tarea",
    femenino: true,
    rutaLista: "/tareas",
    aFormulario: (tarea) => ({
      titulo: tarea.titulo || "",
      descripcion: tarea.descripcion || "",
      estado: tarea.estado || "pendiente",
      prioridad: tarea.prioridad || "media",
      fecha: aFechaInput(tarea.fecha),
      asignado: tarea.asignado || "",
      asignadoId: tarea.asignadoId || "",
      departamento: tarea.departamento || "",
    }),
    aEnvio: (datos) => {
      if (!esAdmin) return { estado: datos.estado };
      const { asignadoId, ...resto } = datos;
      return asignadoId ? { ...resto, asignadoId } : resto;
    },
  });

  useEffect(() => {
    if (!esAdmin) return;
    getPersonalRequest({ limit: 100, estado: "activo" })
      .then((res) => setPersonal(res.data?.data?.items || []))
      .catch(() => setPersonal([]));
  }, [esAdmin]);

  const handleAsignadoChange = (e) => {
    const persona = personal.find((p) => p._id === e.target.value);
    formulario.setFormData((prev) => ({
      ...prev,
      asignadoId: persona?._id || "",
      asignado: persona?.nombre || "",
      departamento: persona?.departamento || "",
    }));
  };

  return (
    <TareasForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
      handleAsignadoChange={handleAsignadoChange}
      personal={personal}
      user={user}
    />
  );
}
