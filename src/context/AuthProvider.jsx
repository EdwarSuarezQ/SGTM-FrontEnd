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
const CLAVE_USUARIO = "sgtm:usuario";

const usuarioGuardado = () => {
  if (!localStorage.getItem(CLAVE_TOKEN)) return null;
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIO));
  } catch {
    return null;
  }
};

const guardarUsuario = (usuario) => {
  if (usuario) localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
  else localStorage.removeItem(CLAVE_USUARIO);
};

const borrarSesion = () => {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
};

export function AuthProvider({ children }) {
  const [user, setUsuario] = useState(usuarioGuardado);
  const [loading, setLoading] = useState(
    () => Boolean(localStorage.getItem(CLAVE_TOKEN)) && !usuarioGuardado()
  );

  const setUser = useCallback((usuario) => {
    guardarUsuario(usuario);
    setUsuario(usuario);
  }, []);

  useEffect(() => {
    if (!localStorage.getItem(CLAVE_TOKEN)) return;
    verifyTokenRequest()
      .then((res) => setUser(res.data?.user ?? null))
      .catch((error) => {
        const estado = error.response?.status;
        if (estado === 401 || estado === 403 || !usuarioGuardado()) {
          borrarSesion();
          setUsuario(null);
        }
      })
      .finally(() => setLoading(false));
  }, [setUser]);

  useEffect(() => {
    const cerrarSesionExpirada = () => {
      borrarSesion();
      setUsuario(null);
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
  }, [setUser]);

  const login = useCallback(
    (credentials) => iniciarSesion(() => loginRequest(credentials)),
    [iniciarSesion]
  );

  const loginDemo = useCallback(() => iniciarSesion(loginDemoRequest), [iniciarSesion]);

  const logout = useCallback(() => {
    logoutRequest().catch(() => {});
    borrarSesion();
    setUsuario(null);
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
    [user, setUser, loading, login, loginDemo, logout]
  );

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
