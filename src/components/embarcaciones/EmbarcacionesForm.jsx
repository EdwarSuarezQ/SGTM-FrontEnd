import { useState } from "react";
import { getFieldClassName } from "../../utils/formValidation";
import ErrorMessage from "../common/ErrorMessage";
import PaginaFormulario from "../common/PaginaFormulario";

const EmbarcacionesForm = ({
  esEdicion,
  onGuardar,
  guardando,
  cargando,
  formData,
  handleInputChange,
}) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const validateField = (name, value) => {
    switch (name) {
      case 'nombre':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el nombre de la embarcación';
        }
        if (value.length < 3) {
          return 'El nombre debe contener al menos 3 caracteres';
        }
        return null;

      case 'imo':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el número IMO';
        }
        if (value.length < 7) {
          return 'El número IMO debe contener al menos 7 caracteres';
        }
        return null;

      case 'fecha':
        if (!value) {
          return 'Por favor, seleccione la fecha de arribo (ETA)';
        }
        return null;

      case 'capacidad':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese la capacidad de la embarcación';
        }
        return null;

      case 'tipo':
        if (!value) {
          return 'Por favor, seleccione el tipo de embarcación';
        }
        return null;

      case 'estado':
        if (!value) {
          return 'Por favor, seleccione el estado de la embarcación';
        }
        return null;

      default:
        return null;
    }
  };
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };
  const handleInputChangeWithValidation = (e) => {
    handleInputChange(e);
    const { name, value } = e.target;
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    const fieldsToValidate = ['nombre', 'imo', 'fecha', 'capacidad', 'tipo', 'estado'];

    fieldsToValidate.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field] = error;
      }
    });
    const allTouched = {};
    fieldsToValidate.forEach(field => {
      allTouched[field] = true;
    });
    setTouched(allTouched);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onGuardar();
  };

  return (
    <PaginaFormulario
      titulo={esEdicion ? "Editar embarcación" : "Nueva embarcación"}
      descripcion="Datos de identificación, tipo y capacidad de la embarcación."
      volverA="/embarcaciones"
      volverTexto="Volver a Embarcaciones"
      onSubmit={handleFormSubmit}
      guardando={guardando}
      cargando={cargando}
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nombre *
        </label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('nombre', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        />
        <ErrorMessage error={errors.nombre} touched={touched.nombre} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Número IMO *
        </label>
        <input
          type="text"
          name="imo"
          value={formData.imo}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('imo', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        />
        <ErrorMessage error={errors.imo} touched={touched.imo} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Fecha de Arribo (ETA) *
        </label>
        <input
          type="date"
          name="fecha"
          value={formData.fecha ? new Date(formData.fecha).toISOString().split('T')[0] : ''}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('fecha', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        />
        <ErrorMessage error={errors.fecha} touched={touched.fecha} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Capacidad *
        </label>
        <input
          type="text"
          name="capacidad"
          value={formData.capacidad}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('capacidad', errors, touched, 'w-full px-3 py-2 border rounded-md')}
          placeholder="Ej. 5000 TEU"
        />
        <ErrorMessage error={errors.capacidad} touched={touched.capacidad} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo *
          </label>
          <select
            name="tipo"
            value={formData.tipo}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={getFieldClassName('tipo', errors, touched, 'w-full px-3 py-2 border rounded-md')}
          >
            <option value="">Seleccionar tipo...</option>
            <option value="contenedor">Portacontenedores</option>
            <option value="granel">Granelero</option>
            <option value="general">Carga general</option>
            <option value="cisterna">Tanquero</option>
          </select>
          <ErrorMessage error={errors.tipo} touched={touched.tipo} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Estado *
          </label>
          <select
            name="estado"
            value={formData.estado}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={getFieldClassName('estado', errors, touched, 'w-full px-3 py-2 border rounded-md')}
          >
            <option value="">Seleccionar estado...</option>
            <option value="pendiente">Pendiente</option>
            <option value="en-transito">En tránsito</option>
            <option value="en-ruta">En ruta</option>
            <option value="en-puerto">En puerto</option>
          </select>
          <ErrorMessage error={errors.estado} touched={touched.estado} />
        </div>
      </div>
    </PaginaFormulario>
  );
};

export default EmbarcacionesForm;
