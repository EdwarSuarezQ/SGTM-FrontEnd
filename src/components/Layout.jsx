import { Suspense, useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import Loader from "./common/Loader";
import { useAuth } from "../context/useAuth";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { esDemo } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex flex-1 pt-16">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          isCollapsed={sidebarCollapsed}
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
