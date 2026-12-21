import { useState } from "react";
import { toast } from "react-hot-toast";
import {
  ClipboardDocumentCheckIcon,
  TruckIcon,
  CubeIcon,
  BuildingStorefrontIcon,
  UserGroupIcon,
  MapIcon,
  DocumentTextIcon,
  ArrowDownTrayIcon,
} from "@heroicons/react/24/outline";
import { exportDataRequest } from "../api/exportar";
import { exportConfig, aFilas } from "../utils/exportConfig";
import { rangoDeInputs, aParametros } from "../utils/fechas";
import { mensajeError } from "../utils/confirmar";
import Loader from "../components/common/Loader";

const ICONOS = {
  tareas: ClipboardDocumentCheckIcon,
  embarques: TruckIcon,
  embarcaciones: CubeIcon,
  almacen: BuildingStorefrontIcon,
  personal: UserGroupIcon,
  rutas: MapIcon,
  facturas: DocumentTextIcon,
};

const FORMATOS = [
  { valor: "excel", texto: "Excel", extension: "xlsx" },
  { valor: "csv", texto: "CSV", extension: "csv" },
  { valor: "json", texto: "JSON", extension: "json" },
];

const FILTROS_VACIOS = { desde: "", hasta: "", estado: "" };

const descargar = (contenido, tipo, nombre) => {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombre;
  document.body.appendChild(enlace);
  enlace.click();
  enlace.remove();
  URL.revokeObjectURL(url);
};

const celdaCsv = (valor) => {
  const texto = String(valor);
  return /[;"\n\r]/.test(texto) ? `"${texto.replace(/"/g, '""')}"` : texto;
};

const aCsv = (filas, titulos) =>
  [titulos, ...filas.map((fila) => titulos.map((t) => fila[t]))]
    .map((linea) => linea.map(celdaCsv).join(";"))
    .join("\r\n");

const aExcel = async (filas, titulos, hojaNombre) => {
  const { default: ExcelJS } = await import("exceljs");
  const libro = new ExcelJS.Workbook();
  const hoja = libro.addWorksheet(hojaNombre);
  hoja.columns = titulos.map((titulo) => ({
    header: titulo,
    key: titulo,
    width: Math.min(45, Math.max(titulo.length, ...filas.map((f) => String(f[titulo]).length)) + 2),
  }));
  filas.forEach((fila) => hoja.addRow(fila));
  const cabecera = hoja.getRow(1);
  cabecera.font = { bold: true, color: { argb: "FFFFFFFF" } };
  cabecera.fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF1D4ED8" } };
  hoja.views = [{ state: "frozen", ySplit: 1 }];
  return libro.xlsx.writeBuffer();
};

function ExportarDatos() {
  const [recurso, setRecurso] = useState("tareas");
  const [formato, setFormato] = useState("excel");
  const [filtros, setFiltros] = useState(FILTROS_VACIOS);
  const [exportando, setExportando] = useState(false);

  const config = exportConfig[recurso];
  const hayFiltros = Object.values(filtros).some(Boolean);
  const fechasInvertidas = filtros.desde && filtros.hasta && filtros.desde > filtros.hasta;

  const elegirRecurso = (valor) => {
    setRecurso(valor);
    setFiltros((previos) => ({ ...previos, estado: "" }));
  };

  const cambiarFiltro = (e) => setFiltros((previos) => ({ ...previos, [e.target.name]: e.target.value }));

  const exportar = async () => {
    if (fechasInvertidas) {
      toast.error("La fecha inicial no puede ser posterior a la final");
      return;
    }
    setExportando(true);
    try {
      const params = {
        ...aParametros(rangoDeInputs(filtros.desde, filtros.hasta)),
        ...(filtros.estado ? { estado: filtros.estado } : {}),
      };
      const res = await exportDataRequest(recurso, params);
      const registros = res.data.data;
      if (registros.length === 0) {
        toast.error(hayFiltros ? "No hay registros con esos filtros" : "No hay registros para exportar");
        return;
      }

      const filas = aFilas(recurso, registros);
      const titulos = config.columnas.map((c) => c.titulo);
      const { extension } = FORMATOS.find((f) => f.valor === formato);
      const nombre = `${config.etiqueta.toLowerCase()}_${new Date().toLocaleDateString("en-CA")}.${extension}`;

      if (formato === "excel") {
        const contenido = await aExcel(filas, titulos, config.etiqueta);
        descargar(contenido, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", nombre);
      } else if (formato === "csv") {
        descargar(`\uFEFF${aCsv(filas, titulos)}`, "text/csv;charset=utf-8", nombre);
      } else {
        descargar(JSON.stringify(filas, null, 2), "application/json", nombre);
      }

      const cantidad = registros.length;
      toast.success(`Se ${cantidad === 1 ? "exportó 1 registro" : `exportaron ${cantidad} registros`} de ${config.etiqueta.toLowerCase()}`);
    } catch (error) {
      toast.error(mensajeError(error, "No se pudieron exportar los datos"));
    } finally {
      setExportando(false);
    }
  };

  const claseCampo =
    "w-full px-3 py-2 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-2xl font-bold text-gray-900">Exportar datos</h1>
      <p className="text-gray-600 mt-1 mb-6">Descarga los registros del sistema en Excel, CSV o JSON.</p>

      <section className="bg-white rounded-lg shadow-md p-5 sm:p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">1. ¿Qué quieres exportar?</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Object.entries(exportConfig).map(([valor, { etiqueta }]) => {
            const Icono = ICONOS[valor];
            const activo = valor === recurso;
            return (
              <button
                key={valor}
                type="button"
                aria-pressed={activo}
                onClick={() => elegirRecurso(valor)}
                className={`flex items-center gap-3 p-3 rounded-lg border text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  activo ? "border-blue-500 bg-blue-50 text-blue-800" : "border-gray-200 text-gray-800 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icono className={`w-5 h-5 shrink-0 ${activo ? "text-blue-600" : "text-gray-500"}`} />
                <span className="font-medium">{etiqueta}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-lg shadow-md p-5 sm:p-6 mb-6">
        <div className="flex items-center justify-between gap-4 mb-1">
          <h2 className="text-lg font-semibold text-gray-900">2. Filtros (opcional)</h2>
          {hayFiltros && (
            <button
              type="button"
              onClick={() => setFiltros(FILTROS_VACIOS)}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Quitar filtros
            </button>
          )}
        </div>
        <p className="text-sm text-gray-500 mb-4">
          Las fechas se aplican a la {config.campoFecha.toLowerCase()} de cada registro.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1">{config.campoFecha} desde</span>
            <input type="date" name="desde" value={filtros.desde} onChange={cambiarFiltro} className={claseCampo} />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1">{config.campoFecha} hasta</span>
            <input
              type="date"
              name="hasta"
              value={filtros.hasta}
              min={filtros.desde || undefined}
              onChange={cambiarFiltro}
              className={claseCampo}
            />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1">Estado</span>
            <select name="estado" value={filtros.estado} onChange={cambiarFiltro} className={claseCampo}>
              <option value="">Todos los estados</option>
              {config.estados.map(({ valor, texto }) => (
                <option key={valor} value={valor}>
                  {texto}
                </option>
              ))}
            </select>
          </label>
        </div>
        {fechasInvertidas && (
          <p className="text-sm text-red-600 mt-3">La fecha inicial no puede ser posterior a la final.</p>
        )}
      </section>

      <section className="bg-white rounded-lg shadow-md p-5 sm:p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">3. Formato</h2>
        <div className="flex flex-wrap gap-2 mb-4" role="radiogroup" aria-label="Formato de exportación">
          {FORMATOS.map(({ valor, texto }) => (
            <button
              key={valor}
              type="button"
              role="radio"
              aria-checked={formato === valor}
              onClick={() => setFormato(valor)}
              className={`px-4 py-2 rounded-md border text-sm font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                formato === valor ? "border-blue-500 bg-blue-50 text-blue-800" : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {texto}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mb-6">
          Columnas: {config.columnas.map((c) => c.titulo).join(", ")}.
        </p>
        <div className="flex justify-center sm:justify-end">
          <button
            type="button"
            onClick={exportar}
            disabled={exportando || fechasInvertidas}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {exportando ? (
              <>
                <Loader size="sm" color="text-white" />
                Exportando...
              </>
            ) : (
              <>
                <ArrowDownTrayIcon className="w-5 h-5" />
                Exportar {config.etiqueta.toLowerCase()}
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ExportarDatos;
