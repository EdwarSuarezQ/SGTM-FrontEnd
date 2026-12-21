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
const TareaFormulario = lazy(() => import("./pages/formularios/TareaFormulario"));
const EmbarqueFormulario = lazy(() => import("./pages/formularios/EmbarqueFormulario"));
const FacturaFormulario = lazy(() => import("./pages/formularios/FacturaFormulario"));
const RutaFormulario = lazy(() => import("./pages/formularios/RutaFormulario"));
const EmbarcacionFormulario = lazy(() => import("./pages/formularios/EmbarcacionFormulario"));
const AlmacenFormulario = lazy(() => import("./pages/formularios/AlmacenFormulario"));
const PersonalFormulario = lazy(() => import("./pages/formularios/PersonalFormulario"));
const TareaDetalle = lazy(() => import("./pages/detalles/TareaDetalle"));
const EmbarqueDetalle = lazy(() => import("./pages/detalles/EmbarqueDetalle"));
const FacturaDetalle = lazy(() => import("./pages/detalles/FacturaDetalle"));
const RutaDetalle = lazy(() => import("./pages/detalles/RutaDetalle"));
const EmbarcacionDetalle = lazy(() => import("./pages/detalles/EmbarcacionDetalle"));
const AlmacenDetalle = lazy(() => import("./pages/detalles/AlmacenDetalle"));
const PersonalDetalle = lazy(() => import("./pages/detalles/PersonalDetalle"));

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
            <Route path="embarques/:id" element={<EmbarqueDetalle />} />
            <Route path="facturas/:id" element={<FacturaDetalle />} />
            <Route path="perfil" element={<Profile />} />
            <Route path="mi-espacio" element={<MiEspacio />} />

            <Route element={<RequiereRol roles={PERSONAL_INTERNO} />}>
              <Route path="tareas" element={<Tareas />} />
              <Route path="rutas" element={<Rutas />} />
              <Route path="embarcaciones" element={<Embarcaciones />} />
              <Route path="almacen" element={<Almacenes />} />
              <Route path="tareas/:id/editar" element={<TareaFormulario />} />
              <Route path="tareas/:id" element={<TareaDetalle />} />
              <Route path="rutas/:id" element={<RutaDetalle />} />
              <Route path="embarcaciones/:id" element={<EmbarcacionDetalle />} />
              <Route path="almacen/:id" element={<AlmacenDetalle />} />
            </Route>

            <Route element={<RequiereRol roles={ADMIN} />}>
              <Route path="personal" element={<Personal />} />
              <Route path="estadisticas" element={<Estadisticas />} />
              <Route path="exportar-datos" element={<ExportarDatos />} />
              <Route path="tareas/nueva" element={<TareaFormulario />} />
              <Route path="embarques/nuevo" element={<EmbarqueFormulario />} />
              <Route path="embarques/:id/editar" element={<EmbarqueFormulario />} />
              <Route path="facturas/nueva" element={<FacturaFormulario />} />
              <Route path="facturas/:id/editar" element={<FacturaFormulario />} />
              <Route path="rutas/nueva" element={<RutaFormulario />} />
              <Route path="rutas/:id/editar" element={<RutaFormulario />} />
              <Route path="embarcaciones/nueva" element={<EmbarcacionFormulario />} />
              <Route path="embarcaciones/:id/editar" element={<EmbarcacionFormulario />} />
              <Route path="almacen/nuevo" element={<AlmacenFormulario />} />
              <Route path="almacen/:id/editar" element={<AlmacenFormulario />} />
              <Route path="personal/nuevo" element={<PersonalFormulario />} />
              <Route path="personal/:id/editar" element={<PersonalFormulario />} />
              <Route path="personal/:id" element={<PersonalDetalle />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
