import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import PrivateRoute from "./components/PrivateRoute";
import RequiereRol from "./components/RequiereRol";
import Layout from "./components/Layout";
import AvisoServidor from "./components/AvisoServidor";
import Loader from "./components/common/Loader";

const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Tareas = lazy(() => import("./pages/Tareas"));
const Embarques = lazy(() => import("./pages/Embarques"));
const Personal = lazy(() => import("./pages/Personal"));
const Rutas = lazy(() => import("./pages/Rutas"));
const Facturas = lazy(() => import("./pages/Facturas"));
const Embarcaciones = lazy(() => import("./pages/Embarcaciones"));
const Almacenes = lazy(() => import("./pages/Almacenes"));
const Estadisticas = lazy(() => import("./pages/Estadisticas"));
const ExportarDatos = lazy(() => import("./pages/ExportarDatos"));
const Profile = lazy(() => import("./pages/Profile"));
const MiEspacio = lazy(() => import("./pages/MiEspacio"));

const ADMIN = ["admin"];
const PERSONAL_INTERNO = ["admin", "empleado"];

const CargandoPagina = () => (
  <div className="flex justify-center items-center py-24">
    <Loader size="lg" color="text-blue-600" />
  </div>
);

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <AvisoServidor />
      <Suspense fallback={<CargandoPagina />}>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="inicio" element={<Navigate to="/" replace />} />
            <Route path="embarques" element={<Embarques />} />
            <Route path="facturas" element={<Facturas />} />
            <Route path="perfil" element={<Profile />} />
            <Route path="mi-espacio" element={<MiEspacio />} />

            <Route element={<RequiereRol roles={PERSONAL_INTERNO} />}>
              <Route path="tareas" element={<Tareas />} />
              <Route path="rutas" element={<Rutas />} />
              <Route path="embarcaciones" element={<Embarcaciones />} />
              <Route path="almacen" element={<Almacenes />} />
            </Route>

            <Route element={<RequiereRol roles={ADMIN} />}>
              <Route path="personal" element={<Personal />} />
              <Route path="estadisticas" element={<Estadisticas />} />
              <Route path="exportar-datos" element={<ExportarDatos />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
