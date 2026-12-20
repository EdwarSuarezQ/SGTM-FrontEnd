import { useState } from "react";
import { Navigate, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login, loginDemo, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.email.trim()) return "El correo electrónico es requerido";
    if (!/\S+@\S+\.\S+/.test(formData.email)) return "El formato del correo electrónico no es válido";
    if (!formData.password) return "La contraseña es requerida";
    return "";
  };

  const entrar = async (tipo, accion) => {
    setEnviando(tipo);
    setError("");
    try {
      await accion();
      navigate(from, { replace: true });
    } catch (err) {
      setError(typeof err === "string" ? err : "Error al iniciar sesión. Verifica tus credenciales.");
    } finally {
      setEnviando(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errorValidacion = validateForm();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }
    entrar("login", () => login({ email: formData.email, password: formData.password }));
  };

  const handleDemo = () => entrar("demo", loginDemo);

  if (isAuthenticated && !enviando) return <Navigate to={from} replace />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e9f5ff] p-4">
      <div className="bg-white w-full max-w-md px-6 py-10 sm:px-10 sm:py-12 rounded-2xl shadow-lg shadow-blue-100 border border-gray-200">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="SGTM" className="h-14 w-14 object-contain" />
        </div>

        <h1 className="text-center text-xl sm:text-2xl font-bold text-gray-900">
          Iniciar sesión
        </h1>
        <p className="text-center text-sm text-gray-600 mb-8">
          Sistema de Gestión Portuaria - Buenaventura
        </p>

        {error && (
          <p role="alert" className="text-red-600 text-sm bg-red-100 p-2 rounded mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-800">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoComplete="email"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm font-medium text-gray-800">
              Contraseña
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full mt-1 px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-blue-600 transition-colors"
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={enviando !== null}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-2 rounded-lg font-medium transition-colors"
          >
            {enviando === "login" ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-xs text-gray-400">o</span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <button
          type="button"
          onClick={handleDemo}
          disabled={enviando !== null}
          className="w-full border border-blue-600 text-blue-700 hover:bg-blue-50 disabled:opacity-60 disabled:cursor-not-allowed py-2 rounded-lg font-medium transition-colors"
        >
          {enviando === "demo" ? "Entrando..." : "Entrar como demo"}
        </button>
        <p className="mt-2 text-center text-xs text-gray-500">
          Acceso de administrador en modo solo lectura, con datos de ejemplo.
        </p>
      </div>
    </div>
  );
}

export default Login;
