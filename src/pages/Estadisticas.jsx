import { useCallback, useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import {
  ArrowPathIcon,
  ClipboardDocumentCheckIcon,
  TruckIcon,
  BanknotesIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/outline";
import { EsqueletoPanel } from "../components/common/Esqueleto";
import { getEstadisticasRequest } from "../api/estadisticas";
import { mensajeError } from "../utils/confirmar";
import { PERIODOS, rangoDePeriodo, aParametros } from "../utils/fechas";
import {
  formatCurrency,
  getEstadoText,
  getTextoPrioridad,
  getTextoEstadoEmbarque,
  getEstadoTextFactura,
  getTextoEstado,
  getTextoEstadoAlmacen,
  getEstadoTextRuta,
  getEstadoTextPersonal,
} from "../utils/helpers";

const COLORES = {
  pendiente: "bg-yellow-400",
  "en-progreso": "bg-blue-500",
  completada: "bg-green-500",
  alta: "bg-red-500",
  media: "bg-yellow-400",
  baja: "bg-green-500",
  "en-transito": "bg-blue-500",
  "en-aduana": "bg-orange-400",
  entregado: "bg-green-500",
  retrasado: "bg-red-500",
  cancelado: "bg-gray-400",
  completado: "bg-emerald-600",
  pagada: "bg-green-500",
  vencida: "bg-red-500",
  cancelada: "bg-gray-400",
  "en-ruta": "bg-indigo-500",
  "en-puerto": "bg-teal-500",
  operativo: "bg-green-500",
  mantenimiento: "bg-yellow-400",
  inoperativo: "bg-red-500",
  activa: "bg-green-500",
  inactiva: "bg-gray-400",
  activo: "bg-green-500",
  inactivo: "bg-gray-400",
};

const porcentaje = (parte, total) => (total ? Math.round((parte / total) * 100) : 0);
const cantidad = (n, singular, plural) => `${n} ${n === 1 ? singular : plural}`;

function Tarjeta({ titulo, valor, detalle, icono: Icono, color }) {
  return (
    <div className="bg-white p-5 rounded-lg shadow-md">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-gray-600">{titulo}</p>
        <span className={`p-1.5 rounded-md shrink-0 ${color}`}>
          <Icono className="w-5 h-5" />
        </span>
      </div>
      <p className="mt-2 text-2xl lg:text-xl 2xl:text-2xl font-bold text-gray-900 whitespace-nowrap">{valor}</p>
      <p className="mt-3 text-sm text-gray-600">{detalle}</p>
    </div>
  );
}

function Distribucion({ titulo, total, conteos, texto, extra, nota, vacio = "No hay registros" }) {
  const filas = Object.entries(conteos).filter(([, n]) => n > 0);
  return (
    <section className="bg-white p-5 rounded-lg shadow-md">
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{titulo}</h3>
        <span className="text-sm text-gray-500 shrink-0">{total} en total</span>
      </div>
      {filas.length === 0 ? (
        <p className="text-sm text-gray-500 py-4 text-center">{vacio}</p>
      ) : (
        <ul className="space-y-3">
          {filas.map(([clave, n]) => (
            <li key={clave}>
              <div className="flex justify-between gap-3 text-sm mb-1">
                <span className="text-gray-700">{texto(clave)}</span>
                <span className="font-medium text-gray-900 text-right">
                  {n} ({porcentaje(n, total)} %){extra ? ` · ${extra(clave)}` : ""}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${COLORES[clave] || "bg-gray-400"}`}
                  style={{ width: `${porcentaje(n, total)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
      {nota && <p className="mt-4 pt-3 border-t border-gray-100 text-sm text-gray-600">{nota}</p>}
    </section>
  );
}

function Estadisticas() {
  const [periodo, setPeriodo] = useState("todo");
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);

  const cargar = useCallback(async (valor) => {
    setCargando(true);
    try {
      const res = await getEstadisticasRequest(aParametros(rangoDePeriodo(valor)));
      setDatos(res.data.data);
    } catch (error) {
      toast.error(mensajeError(error, "No se pudieron cargar las estadísticas"));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar(periodo);
  }, [cargar, periodo]);

  if (!datos) {
    if (cargando) return <EsqueletoPanel texto="Cargando estadísticas..." paneles={4} />;
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 text-center text-gray-600">
        <p>No se pudieron cargar las estadísticas.</p>
        <button
          type="button"
          onClick={() => cargar(periodo)}
          className="mt-4 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
        >
          Reintentar
        </button>
      </div>
    );
  }

  const { tareas, embarques, facturas, embarcaciones, almacenes, rutas, personal } = datos;
  const textoPeriodo = PERIODOS.find((p) => p.valor === periodo).texto.toLowerCase();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Estadísticas</h1>
          <p className="text-gray-600 mt-1">Resumen de la operación del puerto</p>
        </div>
        <div className="flex items-end gap-2">
          <label className="block">
            <span className="block text-sm font-medium text-gray-700 mb-1">Periodo</span>
            <select
              value={periodo}
              onChange={(e) => setPeriodo(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {PERIODOS.map(({ valor, texto }) => (
                <option key={valor} value={valor}>
                  {texto}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => cargar(periodo)}
            disabled={cargando}
            aria-label="Actualizar estadísticas"
            title="Actualizar"
            className="p-2.5 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
          >
            <ArrowPathIcon className={`w-5 h-5 ${cargando ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className={`transition-opacity ${cargando ? "opacity-60" : ""}`} aria-busy={cargando}>
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
          Actividad: {textoPeriodo}
        </h2>
        <p className="text-sm text-gray-500 mb-4">
          Tareas por fecha límite, embarques por fecha de salida y facturas por fecha de emisión.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Tarjeta
            titulo="Tareas"
            valor={tareas.total}
            detalle={`${cantidad(tareas.porEstado.completada, "completada", "completadas")} · ${cantidad(tareas.vencidas, "vencida", "vencidas")}`}
            icono={ClipboardDocumentCheckIcon}
            color="bg-blue-100 text-blue-700"
          />
          <Tarjeta
            titulo="Embarques"
            valor={embarques.total}
            detalle={`${embarques.porEstado["en-transito"]} en tránsito · ${embarques.pesoTotal.toLocaleString("es-CO")} kg`}
            icono={TruckIcon}
            color="bg-green-100 text-green-700"
          />
          <Tarjeta
            titulo="Facturado"
            valor={formatCurrency(facturas.facturado)}
            detalle={`Cobrado: ${formatCurrency(facturas.cobrado)}`}
            icono={BanknotesIcon}
            color="bg-purple-100 text-purple-700"
          />
          <Tarjeta
            titulo="Por cobrar"
            valor={formatCurrency(facturas.porCobrar)}
            detalle={`${cantidad(facturas.porEstado.vencida, "factura vencida", "facturas vencidas")} por ${formatCurrency(facturas.montoPorEstado.vencida)}`}
            icono={ExclamationTriangleIcon}
            color="bg-red-100 text-red-700"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <Distribucion
            titulo="Tareas"
            total={tareas.total}
            conteos={tareas.porEstado}
            texto={getEstadoText}
            vacio="No hay tareas en este periodo"
            nota={`Prioridad: ${Object.entries(tareas.porPrioridad)
              .map(([p, n]) => `${getTextoPrioridad(p).toLowerCase()} ${n}`)
              .join(" · ")}`}
          />
          <Distribucion
            titulo="Embarques"
            total={embarques.total}
            conteos={embarques.porEstado}
            texto={getTextoEstadoEmbarque}
            vacio="No hay embarques en este periodo"
            nota={`Valor declarado: ${formatCurrency(embarques.valorDeclarado)}`}
          />
          <Distribucion
            titulo="Facturas"
            total={facturas.total}
            conteos={facturas.porEstado}
            texto={getEstadoTextFactura}
            extra={(estado) => formatCurrency(facturas.montoPorEstado[estado])}
            vacio="No hay facturas en este periodo"
          />
        </div>

        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">Estado actual</h2>
        <p className="text-sm text-gray-500 mb-4">Estos datos no dependen del periodo elegido.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Distribucion
            titulo="Embarcaciones"
            total={embarcaciones.total}
            conteos={embarcaciones.porEstado}
            texto={getTextoEstado}
          />
          <Distribucion
            titulo="Almacenes"
            total={almacenes.total}
            conteos={almacenes.porEstado}
            texto={getTextoEstadoAlmacen}
            nota={`Ocupación promedio: ${almacenes.ocupacionPromedio} %`}
          />
          <Distribucion titulo="Rutas" total={rutas.total} conteos={rutas.porEstado} texto={getEstadoTextRuta} />
          <Distribucion
            titulo="Personal"
            total={personal.total}
            conteos={personal.porEstado}
            texto={getEstadoTextPersonal}
          />
        </div>
      </div>
    </div>
  );
}

export default Estadisticas;
