export const obtenerCiudades = async (pais, estado) => {
  const { default: City } = await import("country-state-city/lib/city");
  return City.getCitiesOfState(pais, estado);
};
