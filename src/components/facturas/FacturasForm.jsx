import { useState } from "react";
import { getFieldClassName } from "../../utils/formValidation";
import ErrorMessage from "../common/ErrorMessage";
import PaginaFormulario from "../common/PaginaFormulario";

const FacturasForm = ({
  esEdicion,
  onGuardar,
  guardando,
  cargando,
  formData,
  handleInputChange,
  handleEmbarqueChange,
  opcionesEstados,
  embarques,
}) => {
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'idFactura':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el ID de la factura';
        }
        return null;
      case 'cliente':
        if (!value || value.trim() === '') {
          return 'Por favor, ingrese el nombre del cliente';
        }
        return null;
      case 'fechaEmision':
        if (!value) {
          return 'Por favor, seleccione la fecha de emisión';
        }
        return null;
      case 'monto':
        if (!value || value === '' || Number(value) < 0) {
          return 'Por favor, ingrese un monto válido';
        }
        return null;
      case 'estado':
        if (!value) {
          return 'Por favor, seleccione el estado de la factura';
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
    const fieldsToValidate = ['idFactura', 'cliente', 'fechaEmision', 'monto', 'estado'];

    fieldsToValidate.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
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
      titulo={esEdicion ? "Editar factura" : "Nueva factura"}
      descripcion="Cliente, valores y fechas de la factura."
      volverA="/facturas"
      volverTexto="Volver a Facturas"
      onSubmit={handleFormSubmit}
      guardando={guardando}
      cargando={cargando}
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          ID Factura *
        </label>
        <input
          type="text"
          name="idFactura"
          value={formData.idFactura}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('idFactura', errors, touched, 'w-full px-3 py-2 border rounded-md uppercase')}
          placeholder="Ej: FAC-001"
        />
        <ErrorMessage error={errors.idFactura} touched={touched.idFactura} />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Embarque (Opcional)
        </label>
        <select
          name="embarqueId"
          value={formData.embarqueId}
          onChange={handleEmbarqueChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Sin embarque asociado</option>
          {embarques.map((embarque) => (
            <option key={embarque._id} value={embarque._id}>
              {embarque.numeroGuia} - {embarque.cliente}
            </option>
          ))}
        </select>
        <p className="text-xs text-gray-500 mt-1">
          Al seleccionar un embarque, el cliente se auto-llena
        </p>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cliente *
        </label>
        <input
          type="text"
          name="cliente"
          value={formData.cliente}
          onChange={handleInputChangeWithValidation}
          onBlur={handleBlur}
          className={getFieldClassName('cliente', errors, touched, 'w-full px-3 py-2 border rounded-md')}
          placeholder="Nombre del cliente"
        />
        <ErrorMessage error={errors.cliente} touched={touched.cliente} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha de Emisión *
          </label>
          <input
            type="date"
            name="fechaEmision"
            value={formData.fechaEmision ? new Date(formData.fechaEmision).toISOString().split('T')[0] : ''}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={getFieldClassName('fechaEmision', errors, touched, 'w-full px-3 py-2 border rounded-md')}
          />
          <ErrorMessage error={errors.fechaEmision} touched={touched.fechaEmision} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monto *
          </label>
          <input
            type="number"
            name="monto"
            value={formData.monto}
            onChange={handleInputChangeWithValidation}
            onBlur={handleBlur}
            className={getFieldClassName('monto', errors, touched, 'w-full px-3 py-2 border rounded-md')}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
          <ErrorMessage error={errors.monto} touched={touched.monto} />
        </div>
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
          {opcionesEstados.map((estado) => (
            <option key={estado.value} value={estado.value}>
              {estado.label}
            </option>
          ))}
        </select>
        <ErrorMessage error={errors.estado} touched={touched.estado} />
      </div>
    </PaginaFormulario>
  );
};

export default FacturasForm;
