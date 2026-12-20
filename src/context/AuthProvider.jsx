import { useState, useEffect, useCallback, useMemo } from "react";
import { AuthContext } from "./AuthContext";
import {
  loginRequest,
  loginDemoRequest,
  verifyTokenRequest,
  logoutRequest,
} from "../api/auth";
import { EVENTO_SESION_EXPIRADA } from "../api/axios";

const CLAVE_TOKEN = "token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem(CLAVE_TOKEN)) {
      setLoading(false);
      return;
    }
    verifyTokenRequest()
      .then((res) => setUser(res.data?.user ?? null))
      .catch(() => {
        localStorage.removeItem(CLAVE_TOKEN);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const cerrarSesionExpirada = () => {
      localStorage.removeItem(CLAVE_TOKEN);
      setUser(null);
    };
    window.addEventListener(EVENTO_SESION_EXPIRADA, cerrarSesionExpirada);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, cerrarSesionExpirada);
  }, []);

  const iniciarSesion = useCallback(async (peticion) => {
    try {
      const res = await peticion();
      localStorage.setItem(CLAVE_TOKEN, res.data.token);
      setUser(res.data.user);
    } catch (error) {
      throw error.response?.data?.message || "Error al iniciar sesión";
    }
  }, []);

  const login = useCallback(
    (credentials) => iniciarSesion(() => loginRequest(credentials)),
    [iniciarSesion]
  );

  const loginDemo = useCallback(() => iniciarSesion(loginDemoRequest), [iniciarSesion]);

  const logout = useCallback(() => {
    logoutRequest().catch(() => {});
    localStorage.removeItem(CLAVE_TOKEN);
    setUser(null);
  }, []);

  const valor = useMemo(
    () => ({
      user,
      setUser,
      isAuthenticated: Boolean(user),
      esDemo: Boolean(user?.esDemo),
      loading,
      login,
      loginDemo,
      logout,
    }),
    [user, loading, login, loginDemo, logout]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
