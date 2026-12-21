import {
  getEstadoText,
  getTextoPrioridad,
  getTextoEstadoEmbarque,
  getBadgeTipoCarga,
  getTextoEstado,
  getBadgeInfo,
  getTextoEstadoAlmacen,
  getEstadoTextPersonal,
  getEstadoTextRuta,
  getTipoTextRuta,
  getEstadoTextFactura,
  TIPOS_DOCUMENTO,
} from "./helpers";
import { fechaCorta } from "./fechas";

const opciones = (valores, texto) => valores.map((valor) => ({ valor, texto: texto(valor) }));
const nombreDe = (relacion) => (relacion && typeof relacion === "object" ? relacion.nombre : "");
const numero = (valor) => (typeof valor === "number" ? valor : "");

export const exportConfig = {
  tareas: {
    etiqueta: "Tareas",
    campoFecha: "Fecha límite",
    estados: opciones(["pendiente", "en-progreso", "completada"], getEstadoText),
    columnas: [
      { titulo: "Título", valor: (t) => t.titulo },
      { titulo: "Descripción", valor: (t) => t.descripcion },
      { titulo: "Estado", valor: (t) => getEstadoText(t.estado) },
      { titulo: "Prioridad", valor: (t) => getTextoPrioridad(t.prioridad) },
      { titulo: "Fecha límite", valor: (t) => fechaCorta(t.fecha) },
      { titulo: "Asignada a", valor: (t) => t.asignado },
      { titulo: "Departamento", valor: (t) => t.departamento },
    ],
  },
  embarques: {
    etiqueta: "Embarques",
    campoFecha: "Fecha de salida",
    estados: opciones(
      ["pendiente", "en-transito", "en-aduana", "entregado", "retrasado", "cancelado", "completado"],
      getTextoEstadoEmbarque
    ),
    columnas: [
      { titulo: "Número de guía", valor: (e) => e.numeroGuia },
      { titulo: "Cliente", valor: (e) => e.cliente },
      { titulo: "Origen", valor: (e) => e.origen },
      { titulo: "Destino", valor: (e) => e.destino },
      { titulo: "Estado", valor: (e) => getTextoEstadoEmbarque(e.estado) },
      { titulo: "Tipo de carga", valor: (e) => (e.tipoCarga ? getBadgeTipoCarga(e.tipoCarga).texto : "") },
      { titulo: "Fecha de salida", valor: (e) => fechaCorta(e.fechaSalida) },
      { titulo: "Llegada estimada", valor: (e) => fechaCorta(e.fechaEstimada) },
      { titulo: "Peso (kg)", valor: (e) => numero(e.peso) },
      { titulo: "Volumen (m³)", valor: (e) => numero(e.volumen) },
      { titulo: "Valor declarado (COP)", valor: (e) => numero(e.valorDeclarado) },
      {
        titulo: "Ruta",
        valor: (e) => (e.rutaId && typeof e.rutaId === "object" ? `${e.rutaId.idRuta} · ${e.rutaId.nombre}` : ""),
      },
      { titulo: "Embarcación", valor: (e) => nombreDe(e.embarcacionId) },
      { titulo: "Almacén", valor: (e) => nombreDe(e.almacenId) },
      { titulo: "Supervisor", valor: (e) => nombreDe(e.supervisorId) },
      { titulo: "Observaciones", valor: (e) => e.observaciones },
    ],
  },
  embarcaciones: {
    etiqueta: "Embarcaciones",
    campoFecha: "Fecha de registro",
    estados: opciones(["pendiente", "en-transito", "en-ruta", "en-puerto"], getTextoEstado),
    columnas: [
      { titulo: "Nombre", valor: (e) => e.nombre },
      { titulo: "Número IMO", valor: (e) => e.imo },
      { titulo: "Tipo", valor: (e) => (e.tipo ? getBadgeInfo(e.tipo).nombre : "") },
      { titulo: "Capacidad", valor: (e) => e.capacidad },
      { titulo: "Estado", valor: (e) => getTextoEstado(e.estado) },
      { titulo: "Fecha de arribo (ETA)", valor: (e) => fechaCorta(e.fecha) },
    ],
  },
  almacen: {
    etiqueta: "Almacenes",
    campoFecha: "Fecha de registro",
    estados: opciones(["operativo", "mantenimiento", "inoperativo"], getTextoEstadoAlmacen),
    columnas: [
      { titulo: "Nombre", valor: (a) => a.nombre },
      { titulo: "Ubicación", valor: (a) => a.ubicacion },
      { titulo: "Capacidad", valor: (a) => numero(a.capacidad) },
      { titulo: "Ocupación (%)", valor: (a) => numero(a.ocupacion) },
      { titulo: "Estado", valor: (a) => getTextoEstadoAlmacen(a.estado) },
      { titulo: "Próximo mantenimiento", valor: (a) => fechaCorta(a.proximoMantenimiento) },
    ],
  },
  personal: {
    etiqueta: "Personal",
    campoFecha: "Fecha de registro",
    estados: opciones(["activo", "inactivo"], getEstadoTextPersonal),
    columnas: [
      { titulo: "Nombre", valor: (p) => p.nombre },
      { titulo: "Tipo de documento", valor: (p) => TIPOS_DOCUMENTO[p.tipoDocumento] },
      { titulo: "Número de documento", valor: (p) => p.numeroDocumento },
      { titulo: "Correo", valor: (p) => p.email },
      { titulo: "Puesto", valor: (p) => p.puesto },
      { titulo: "Departamento", valor: (p) => p.departamento },
      { titulo: "Estado", valor: (p) => getEstadoTextPersonal(p.estado) },
      { titulo: "Fecha de registro", valor: (p) => fechaCorta(p.createdAt) },
    ],
  },
  rutas: {
    etiqueta: "Rutas",
    campoFecha: "Fecha de registro",
    estados: opciones(["activa", "pendiente", "completada", "inactiva"], getEstadoTextRuta),
    columnas: [
      { titulo: "Código", valor: (r) => r.idRuta },
      { titulo: "Nombre", valor: (r) => r.nombre },
      { titulo: "Origen", valor: (r) => r.origen },
      { titulo: "País de origen", valor: (r) => r.paisOrigen },
      { titulo: "Destino", valor: (r) => r.destino },
      { titulo: "País de destino", valor: (r) => r.paisDestino },
      { titulo: "Tipo", valor: (r) => getTipoTextRuta(r.tipo) },
      { titulo: "Distancia (km)", valor: (r) => numero(r.distancia) },
      { titulo: "Duración", valor: (r) => r.duracion },
      { titulo: "Viajes al año", valor: (r) => numero(r.viajesAnio) },
      { titulo: "Estado", valor: (r) => getEstadoTextRuta(r.estado) },
    ],
  },
  facturas: {
    etiqueta: "Facturas",
    campoFecha: "Fecha de emisión",
    estados: opciones(["pagada", "pendiente", "vencida", "cancelada"], getEstadoTextFactura),
    columnas: [
      { titulo: "Número de factura", valor: (f) => f.idFactura },
      { titulo: "Cliente", valor: (f) => f.cliente },
      {
        titulo: "Embarque",
        valor: (f) => (f.embarqueId && typeof f.embarqueId === "object" ? f.embarqueId.numeroGuia : ""),
      },
      { titulo: "Concepto", valor: (f) => f.concepto },
      { titulo: "Fecha de emisión", valor: (f) => fechaCorta(f.fechaEmision) },
      { titulo: "Fecha de vencimiento", valor: (f) => fechaCorta(f.fechaVencimiento) },
      { titulo: "Monto (COP)", valor: (f) => numero(f.monto) },
      { titulo: "Estado", valor: (f) => getEstadoTextFactura(f.estado) },
      { titulo: "Notas", valor: (f) => f.notas },
    ],
  },
};

export const aFilas = (recurso, registros) =>
  registros.map((registro) =>
    Object.fromEntries(
      exportConfig[recurso].columnas.map(({ titulo, valor }) => [titulo, valor(registro) ?? ""])
    )
  );
