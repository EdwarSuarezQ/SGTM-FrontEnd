import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function RequiereRol({ roles }) {
  const { user } = useAuth();
  if (!roles.includes(user?.rol)) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}
