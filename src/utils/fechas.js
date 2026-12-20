export const aFechaInput = (valor) => {
  if (!valor) return "";
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? "" : fecha.toISOString().split("T")[0];
};
