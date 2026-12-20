import { useEffect, useState } from "react";
import { getFacturaRequest, createFacturaRequest, updateFacturaRequest } from "../../api/facturas";
import { getEmbarquesRequest } from "../../api/embarques";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { aFechaInput } from "../../utils/fechas";
import { idDe, items } from "../../utils/limpiar";
import { ESTADOS_FACTURA } from "../../utils/opciones";
import FacturasForm from "../../components/facturas/FacturasForm";

const VACIO = {
  idFactura: "",
  cliente: "",
  embarqueId: "",
  fechaEmision: "",
  monto: "",
  estado: "pendiente",
};

export default function FacturaFormulario() {
  const [embarques, setEmbarques] = useState([]);

  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getFacturaRequest,
    crear: createFacturaRequest,
    actualizar: updateFacturaRequest,
    nombre: "factura",
    femenino: true,
    rutaLista: "/facturas",
    aFormulario: (factura) => ({
      idFactura: factura.idFactura || "",
      cliente: factura.cliente || "",
      embarqueId: idDe(factura.embarqueId),
      fechaEmision: aFechaInput(factura.fechaEmision),
      monto: factura.monto ?? "",
      estado: factura.estado || "pendiente",
    }),
    aEnvio: (datos) => ({
      idFactura: datos.idFactura.toUpperCase(),
      cliente: datos.cliente,
      embarqueId: datos.embarqueId || undefined,
      fechaEmision: datos.fechaEmision,
      monto: Number(datos.monto),
      estado: datos.estado,
    }),
  });

  useEffect(() => {
    getEmbarquesRequest({ limit: 100 })
      .then((res) => setEmbarques(items(res).filter((e) => e.estado !== "cancelado")))
      .catch(() => setEmbarques([]));
  }, []);

  const { setFormData } = formulario;
  const handleEmbarqueChange = (e) => {
    const embarqueId = e.target.value;
    const embarque = embarques.find((emb) => emb._id === embarqueId);
    setFormData((prev) => ({
      ...prev,
      embarqueId,
      cliente: embarque ? embarque.cliente : prev.cliente,
    }));
  };

  return (
    <FacturasForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
      handleEmbarqueChange={handleEmbarqueChange}
      opcionesEstados={ESTADOS_FACTURA}
      embarques={embarques}
    />
  );
}
