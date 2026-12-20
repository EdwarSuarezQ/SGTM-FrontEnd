import axios from "axios";
import { inicioPeticion, finPeticion } from "./estadoServidor";

export const EVENTO_SESION_EXPIRADA = "sgtm:sesion-expirada";

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  inicioPeticion();
  return config;
});

instance.interceptors.response.use(
  (response) => {
    finPeticion(true);
    return response;
  },
  (error) => {
    finPeticion(Boolean(error.response));
    const esLogin = error.config?.url?.startsWith("/api/auth/login");
    if (error.response?.status === 401 && !esLogin && localStorage.getItem("token")) {
      window.dispatchEvent(new Event(EVENTO_SESION_EXPIRADA));
    }
    return Promise.reject(error);
  }
);

export default instance;
