import {
  getEmbarcacionRequest,
  createEmbarcacionRequest,
  updateEmbarcacionRequest,
} from "../../api/embarcaciones";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { aFechaInput } from "../../utils/fechas";
import { sinVacios } from "../../utils/limpiar";
import EmbarcacionesForm from "../../components/embarcaciones/EmbarcacionesForm";

const VACIO = {
  nombre: "",
  imo: "",
  fecha: "",
  capacidad: "",
  tipo: "contenedor",
  estado: "pendiente",
};

export default function EmbarcacionFormulario() {
  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getEmbarcacionRequest,
    crear: createEmbarcacionRequest,
    actualizar: updateEmbarcacionRequest,
    nombre: "embarcación",
    femenino: true,
    rutaLista: "/embarcaciones",
    aFormulario: (embarcacion) => ({
      nombre: embarcacion.nombre || "",
      imo: embarcacion.imo || "",
      fecha: aFechaInput(embarcacion.fecha),
      capacidad: embarcacion.capacidad || "",
      tipo: embarcacion.tipo || "contenedor",
      estado: embarcacion.estado || "pendiente",
    }),
    aEnvio: (datos) =>
      sinVacios({
        nombre: datos.nombre.trim(),
        imo: datos.imo.trim(),
        fecha: datos.fecha,
        capacidad: String(datos.capacidad).trim(),
        tipo: datos.tipo,
        estado: datos.estado || "pendiente",
      }),
  });

  return (
    <EmbarcacionesForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
    />
  );
}
