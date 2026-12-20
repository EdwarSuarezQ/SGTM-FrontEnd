import { useState } from "react";
import { getFieldClassName } from "../../utils/formValidation";
import ErrorMessage from "../common/ErrorMessage";
import PaginaFormulario from "../common/PaginaFormulario";

const conValorActual = (opciones, valor) =>
  valor && !opciones.includes(valor) ? [valor, ...opciones] : opciones;

const PersonalForm = ({
  esEdicion,
  onGuardar,
  guardando,
  cargando,
  formData,
  handleInputChange,
  opcionesPuestos,
  opcionesDepartamentos,
}) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const validateField = (name, value) => {
    switch (name) {
      case 'nombre':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el nombre completo del empleado';
        }
        if (value.length < 3) {
          return 'El nombre debe contener al menos 3 caracteres';
        }
        return null;

      case 'email': {
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el correo electrónico';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return 'Por favor, ingrese un correo electrónico válido (ejemplo: usuario@dominio.com)';
        }
        return null;
      }

      case 'tipoDocumento':
        if (!value || value === '') {
          return 'Por favor, seleccione el tipo de documento';
        }
        return null;

      case 'numeroDocumento':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el número de documento';
        }
        if (value.length < 5) {
          return 'El número de documento debe contener al menos 5 caracteres';
        }
        return null;

      case 'puesto':
        if (!value || value === '') {
          return 'Por favor, seleccione el puesto del empleado';
        }
        return null;

      case 'departamento':
        if (!value || value === '') {
          return 'Por favor, seleccione el departamento';
        }
        return null;

      case 'estado':
        if (!value) {
          return 'Por favor, seleccione el estado del empleado';
        }
        return null;

      case 'rol':
        if (!value) {
          return 'Por favor, seleccione el rol del sistema';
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
    const fieldsToValidate = ['nombre', 'email', 'tipoDocumento', 'numeroDocumento', 'puesto', 'departamento', 'estado', 'rol'];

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
      titulo={esEdicion ? "Editar empleado" : "Nuevo empleado"}
      descripcion="Datos personales, cargo y acceso al sistema."
      volverA="/personal"
      volverTexto="Volver a Personal"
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
          Email *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('email', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        />
        <ErrorMessage error={errors.email} touched={touched.email} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Tipo de Documento *
        </label>
        <select
          name="tipoDocumento"
          value={formData.tipoDocumento}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('tipoDocumento', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        >
          <option value="">Seleccionar tipo...</option>
          <option value="1">Cédula de Ciudadanía</option>
          <option value="2">Tarjeta de Identidad</option>
          <option value="3">Cédula de Extranjería</option>
          <option value="4">Pasaporte</option>
        </select>
        <ErrorMessage error={errors.tipoDocumento} touched={touched.tipoDocumento} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Número de Documento *
        </label>
        <input
          type="text"
          name="numeroDocumento"
          value={formData.numeroDocumento}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('numeroDocumento', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        />
        <ErrorMessage error={errors.numeroDocumento} touched={touched.numeroDocumento} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Puesto *
        </label>
        <select
          name="puesto"
          value={formData.puesto}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('puesto', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        >
          <option value="">Seleccionar puesto...</option>
          {conValorActual(opcionesPuestos, formData.puesto).map((puesto) => (
            <option key={puesto} value={puesto}>
              {puesto}
            </option>
          ))}
        </select>
        <ErrorMessage error={errors.puesto} touched={touched.puesto} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Departamento *
        </label>
        <select
          name="departamento"
          value={formData.departamento}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('departamento', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        >
          <option value="">Seleccionar departamento...</option>
          {conValorActual(opcionesDepartamentos, formData.departamento).map((depto) => (
            <option key={depto} value={depto}>
              {depto}
            </option>
          ))}
        </select>
        <ErrorMessage error={errors.departamento} touched={touched.departamento} />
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
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
        </select>
        <ErrorMessage error={errors.estado} touched={touched.estado} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Rol de Sistema *
        </label>
        <select
          name="rol"
          value={formData.rol}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('rol', errors, touched, 'w-full px-3 py-2 border rounded-md')}
        >
          <option value="2">Empleado / Usuario</option>
          <option value="1">Administrador</option>
          <option value="3">Cliente</option>
        </select>
        <ErrorMessage error={errors.rol} touched={touched.rol} />
      </div>
    </PaginaFormulario>
  );
};

export default PersonalForm;
