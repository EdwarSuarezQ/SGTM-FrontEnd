import { Suspense, useCallback, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import Loader from "./common/Loader";
import { useAuth } from "../context/useAuth";

const CLAVE_MENU = "sgtm:menu-contraido";

export default function Layout() {
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);
  const [menuContraido, setMenuContraido] = useState(
    () => localStorage.getItem(CLAVE_MENU) === "1"
  );
  const { esDemo } = useAuth();

  useEffect(() => {
    localStorage.setItem(CLAVE_MENU, menuContraido ? "1" : "0");
  }, [menuContraido]);

  const cerrarMenuMovil = useCallback(() => setMenuMovilAbierto(false), []);
  const alternarMenuMovil = useCallback(() => setMenuMovilAbierto((v) => !v), []);
  const alternarContraido = useCallback(() => setMenuContraido((v) => !v), []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar
        menuMovilAbierto={menuMovilAbierto}
        onToggleSidebar={alternarMenuMovil}
        onToggleCollapse={alternarContraido}
        menuContraido={menuContraido}
      />

      <div className="flex flex-1 pt-16">
        <Sidebar
          isOpen={menuMovilAbierto}
          onClose={cerrarMenuMovil}
          isCollapsed={menuContraido}
          onToggleCollapse={alternarContraido}
        />

        <div className="flex-1 flex flex-col min-h-[calc(100vh-4rem)] min-w-0">
          {esDemo && (
            <div
              role="status"
              className="bg-amber-50 border-b border-amber-200 text-amber-800 text-sm px-6 py-2"
            >
              Estás en el modo demo: puedes recorrer todo el sistema, pero los cambios no se guardan.
            </div>
          )}
          <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
            <Suspense
              fallback={
                <div className="flex justify-center py-24">
                  <Loader size="lg" color="text-blue-600" />
                </div>
              }
            >
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
