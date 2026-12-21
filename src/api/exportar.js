import axios from "./axios";

export const exportDataRequest = (recurso, params) =>
  axios.get(`/api/export/${recurso}`, { params });
