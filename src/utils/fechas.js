export const aFechaInput = (valor) => {
  if (!valor) return "";
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? "" : fecha.toISOString().split("T")[0];
};

export const fechaYHora = (valor) => {
  if (!valor) return "";
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return "";
  return fecha.toLocaleString("es-CO", { dateStyle: "long", timeStyle: "short" });
};

export const seccionRegistro = (registro) => ({
  titulo: "Registro",
  campos: [
    { etiqueta: "Creado", valor: fechaYHora(registro.createdAt) },
    { etiqueta: "Última actualización", valor: fechaYHora(registro.updatedAt) },
  ],
});

const inicioDelDia = (fecha) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
const finDelDia = (fecha) => new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate(), 23, 59, 59, 999);

export const PERIODOS = [
  { valor: "todo", texto: "Todo el historial" },
  { valor: "hoy", texto: "Hoy" },
  { valor: "semana", texto: "Esta semana" },
  { valor: "mes", texto: "Este mes" },
  { valor: "anio", texto: "Este año" },
];

export const rangoDePeriodo = (periodo, hoy = new Date()) => {
  if (periodo === "hoy") return { desde: inicioDelDia(hoy), hasta: finDelDia(hoy) };
  if (periodo === "semana") {
    const lunes = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - ((hoy.getDay() + 6) % 7));
    const domingo = new Date(lunes.getFullYear(), lunes.getMonth(), lunes.getDate() + 6);
    return { desde: lunes, hasta: finDelDia(domingo) };
  }
  if (periodo === "mes") {
    return {
      desde: new Date(hoy.getFullYear(), hoy.getMonth(), 1),
      hasta: finDelDia(new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0)),
    };
  }
  if (periodo === "anio") {
    return { desde: new Date(hoy.getFullYear(), 0, 1), hasta: finDelDia(new Date(hoy.getFullYear(), 11, 31)) };
  }
  return {};
};

export const rangoDeInputs = (desde, hasta) => {
  const leer = (texto) => {
    const [anio, mes, dia] = texto.split("-").map(Number);
    return new Date(anio, mes - 1, dia);
  };
  return {
    ...(desde ? { desde: inicioDelDia(leer(desde)) } : {}),
    ...(hasta ? { hasta: finDelDia(leer(hasta)) } : {}),
  };
};

export const aParametros = (rango) =>
  Object.fromEntries(Object.entries(rango).map(([clave, fecha]) => [clave, fecha.toISOString()]));

export const fechaCorta = (valor) => {
  if (!valor) return "";
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? "" : fecha.toLocaleDateString("es-CO");
};
