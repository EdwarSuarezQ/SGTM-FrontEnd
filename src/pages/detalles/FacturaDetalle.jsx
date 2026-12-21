import { getFacturaRequest, deleteFacturaRequest } from "../../api/facturas";
import { useAuth } from "../../context/useAuth";
import { useDetalleRegistro } from "../../hooks/useDetalleRegistro";
import PaginaDetalle from "../../components/common/PaginaDetalle";
import {
  calcularDiasRestantes,
  formatCurrency,
  formatDate,
  getColorEstadoFactura,
  getEstadoTextFactura,
} from "../../utils/helpers";
import { seccionRegistro } from "../../utils/fechas";
import { idDe } from "../../utils/limpiar";

export default function FacturaDetalle() {
  const { user } = useAuth();
  const esAdmin = user?.rol === "admin";
  const { id, registro: factura, cargando, eliminando, eliminar } = useDetalleRegistro({
    obtener: getFacturaRequest,
    eliminar: deleteFacturaRequest,
    nombre: "factura",
    femenino: true,
    rutaLista: "/facturas",
    describir: (f) => f.idFactura,
  });

  const embarque = factura?.embarqueId;
  const porCobrar = factura && ["pendiente", "vencida"].includes(factura.estado);

  return (
    <PaginaDetalle
      cargando={cargando || !factura}
      etiqueta="Factura"
      titulo={factura?.idFactura}
      subtitulo={factura && `${factura.cliente} · ${formatCurrency(factura.monto)}`}
      insignias={
        factura
          ? [{ texto: getEstadoTextFactura(factura.estado), clase: getColorEstadoFactura(factura.estado) }]
          : []
      }
      volverA="/facturas"
      volverTexto="Volver a Facturas"
      rutaEditar={`/facturas/${id}/editar`}
      puedeEditar={esAdmin}
      puedeEliminar={esAdmin}
      onEliminar={eliminar}
      eliminando={eliminando}
      secciones={
        factura
          ? [
              {
                titulo: "Datos de la factura",
                campos: [
                  { etiqueta: "Número de factura", valor: factura.idFactura },
                  { etiqueta: "Cliente", valor: factura.cliente },
                  { etiqueta: "Monto", valor: formatCurrency(factura.monto) },
                  { etiqueta: "Estado", valor: getEstadoTextFactura(factura.estado) },
                  { etiqueta: "Fecha de emisión", valor: formatDate(factura.fechaEmision) },
                  {
                    etiqueta: "Fecha de vencimiento",
                    valor:
                      factura.fechaVencimiento &&
                      `${formatDate(factura.fechaVencimiento)}${
                        porCobrar ? ` (${calcularDiasRestantes(factura.fechaVencimiento)})` : ""
                      }`,
                  },
                  {
                    etiqueta: "Embarque",
                    valor: embarque && typeof embarque === "object" ? embarque.numeroGuia : "",
                    enlace: embarque && `/embarques/${idDe(embarque)}`,
                  },
                  { etiqueta: "Concepto", valor: factura.concepto, completo: true },
                  { etiqueta: "Notas", valor: factura.notas, completo: true },
                ],
              },
              seccionRegistro(factura),
            ]
          : []
      }
    />
  );
}
