import { getAlmacenRequest, createAlmacenRequest, updateAlmacenRequest } from "../../api/almacenes";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { aFechaInput } from "../../utils/fechas";
import AlmacenesForm from "../../components/almacenes/AlmacenesForm";

const VACIO = {
  nombre: "",
  ubicacion: "",
  capacidad: "",
  ocupacion: "",
  estado: "operativo",
  proximoMantenimiento: "",
};

export default function AlmacenFormulario() {
  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getAlmacenRequest,
    crear: createAlmacenRequest,
    actualizar: updateAlmacenRequest,
    nombre: "almacén",
    rutaLista: "/almacen",
    aFormulario: (almacen) => ({
      nombre: almacen.nombre || "",
      ubicacion: almacen.ubicacion || "",
      capacidad: almacen.capacidad ?? "",
      ocupacion: almacen.ocupacion ?? "",
      estado: almacen.estado || "operativo",
      proximoMantenimiento: aFechaInput(almacen.proximoMantenimiento),
    }),
    aEnvio: (datos) => ({
      nombre: datos.nombre.trim(),
      ubicacion: datos.ubicacion.trim(),
      capacidad: parseInt(datos.capacidad, 10),
      ocupacion: datos.ocupacion === "" ? 0 : parseInt(datos.ocupacion, 10),
      estado: datos.estado,
      proximoMantenimiento: datos.proximoMantenimiento || undefined,
    }),
  });

  return (
    <AlmacenesForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
    />
  );
}
