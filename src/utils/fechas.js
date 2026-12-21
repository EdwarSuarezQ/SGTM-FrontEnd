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
