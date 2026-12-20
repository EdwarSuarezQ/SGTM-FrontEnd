import { useState } from "react";
import { getFieldClassName } from "../../utils/formValidation";
import ErrorMessage from "../common/ErrorMessage";
import PaginaFormulario from "../common/PaginaFormulario";

const CAMPOS_REQUERIDOS = ["titulo", "descripcion", "fecha", "prioridad", "estado"];

const validateField = (name, value) => {
  switch (name) {
    case "titulo":
      if (!value || value.trim() === "") return "Por favor, ingrese un título para la tarea";
      if (value.length < 3) return "El título debe contener al menos 3 caracteres";
      return null;
    case "descripcion":
      return value && value.trim() ? null : "Por favor, describa la tarea";
    case "asignadoId":
      return value ? null : "Por favor, asigne la tarea a una persona";
    case "fecha":
      return value ? null : "Por favor, seleccione una fecha límite";
    case "prioridad":
      return value ? null : "Por favor, seleccione la prioridad de la tarea";
    case "estado":
      return value ? null : "Por favor, seleccione el estado de la tarea";
    default:
      return null;
  }
};

const TareasForm = ({
  esEdicion,
  onGuardar,
  guardando,
  cargando,
  formData,
  handleInputChange,
  handleAsignadoChange,
  personal,
  user,
}) => {
  const isAdmin = user?.rol === "admin";
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleInputChangeWithValidation = (e) => {
    handleInputChange(e);
    const { name, value } = e.target;
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    const campos = isAdmin ? [...CAMPOS_REQUERIDOS, "asignadoId"] : ["estado"];
    campos.forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });
    setTouched(Object.fromEntries(campos.map((field) => [field, true])));
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) onGuardar();
  };

  const claseCampo = (nombre, extra = "") =>
    getFieldClassName(nombre, errors, touched, `w-full px-3 py-2 border rounded-md ${extra}`);

  return (
    <PaginaFormulario
      titulo={esEdicion ? "Editar tarea" : "Nueva tarea"}
      descripcion={
        esEdicion
          ? isAdmin
            ? "Actualiza los datos de la tarea."
            : "Puedes actualizar el estado de la tarea."
          : "Registra una tarea y asígnala a una persona del equipo."
      }
      volverA="/tareas"
      volverTexto="Volver a Tareas"
      onSubmit={handleFormSubmit}
      guardando={guardando}
      cargando={cargando}
    >
      <div>
        <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
        <input
          id="titulo"
          type="text"
          name="titulo"
          value={formData.titulo}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={claseCampo("titulo", "disabled:bg-gray-100")}
          disabled={!isAdmin}
        />
        <ErrorMessage error={errors.titulo} touched={touched.titulo} />
      </div>

      <div>
        <label htmlFor="descripcion" className="block text-sm font-medium text-gray-700 mb-1">Descripción *</label>
        <textarea
          id="descripcion"
          name="descripcion"
          value={formData.descripcion}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={claseCampo("descripcion", "disabled:bg-gray-100")}
          rows="3"
          disabled={!isAdmin}
        />
        <ErrorMessage error={errors.descripcion} touched={touched.descripcion} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="asignado" className="block text-sm font-medium text-gray-700 mb-1">Asignar a *</label>
          {isAdmin ? (
            <select
              id="asignado"
              name="asignadoId"
              value={formData.asignadoId || ""}
              onChange={(e) => {
                handleAsignadoChange(e);
                if (touched.asignadoId) {
                  setErrors((prev) => ({ ...prev, asignadoId: validateField("asignadoId", e.target.value) }));
                }
              }}
              onBlur={handleBlur}
              className={claseCampo("asignadoId")}
            >
              <option value="">Seleccionar persona...</option>
              {personal.map((persona) => (
                <option key={persona._id} value={persona._id}>
                  {persona.nombre} - {persona.puesto} ({persona.departamento})
                </option>
              ))}
            </select>
          ) : (
            <input
              id="asignado"
              type="text"
              value={formData.asignado || "Sin asignar"}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100"
              disabled
            />
          )}
          <ErrorMessage error={errors.asignadoId} touched={touched.asignadoId} />
        </div>

        <div>
          <label htmlFor="fecha" className="block text-sm font-medium text-gray-700 mb-1">Fecha límite *</label>
          <input
            id="fecha"
            type="date"
            name="fecha"
            value={formData.fecha}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={claseCampo("fecha", "disabled:bg-gray-100")}
            disabled={!isAdmin}
          />
          <ErrorMessage error={errors.fecha} touched={touched.fecha} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="prioridad" className="block text-sm font-medium text-gray-700 mb-1">Prioridad *</label>
          <select
            id="prioridad"
            name="prioridad"
            value={formData.prioridad}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={claseCampo("prioridad", "disabled:bg-gray-100")}
            disabled={!isAdmin}
          >
            <option value="">Seleccionar prioridad...</option>
            <option value="baja">Baja</option>
            <option value="media">Media</option>
            <option value="alta">Alta</option>
          </select>
          <ErrorMessage error={errors.prioridad} touched={touched.prioridad} />
        </div>
        <div>
          <label htmlFor="estado" className="block text-sm font-medium text-gray-700 mb-1">Estado *</label>
          <select
            id="estado"
            name="estado"
            value={formData.estado}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={claseCampo("estado")}
          >
            <option value="">Seleccionar estado...</option>
            <option value="pendiente">Pendiente</option>
            <option value="en-progreso">En Progreso</option>
            <option value="completada">Completada</option>
          </select>
          <ErrorMessage error={errors.estado} touched={touched.estado} />
        </div>
      </div>
    </PaginaFormulario>
  );
};

export default TareasForm;
