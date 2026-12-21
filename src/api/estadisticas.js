import axios from "./axios";

export const getEstadisticasRequest = (params) =>
  axios.get("/api/estadisticas/resumen", { params });
