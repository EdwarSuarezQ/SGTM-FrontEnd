import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  HomeIcon,
  ClipboardDocumentCheckIcon,
  TruckIcon,
  MapIcon,
  DocumentTextIcon,
  UserGroupIcon,
  CubeIcon,
  ChartBarIcon,
  ArrowDownTrayIcon,
  BuildingStorefrontIcon,
  UserCircleIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const TODOS = ["admin", "empleado", "cliente"];
const INTERNOS = ["admin", "empleado"];
const ADMIN = ["admin"];

const SECCIONES = [
  {
    titulo: "Navegación",
    items: [
      { nombre: "Inicio", ruta: "/", icono: HomeIcon, exacto: true, roles: TODOS },
      { nombre: "Mi Espacio", ruta: "/mi-espacio", icono: UserCircleIcon, roles: TODOS },
    ],
  },
  {
    titulo: "Menú principal",
    items: [
      { nombre: "Tareas", ruta: "/tareas", icono: ClipboardDocumentCheckIcon, roles: INTERNOS },
      { nombre: "Embarques", ruta: "/embarques", icono: TruckIcon, roles: TODOS },
      { nombre: "Rutas", ruta: "/rutas", icono: MapIcon, roles: INTERNOS },
      { nombre: "Facturas", ruta: "/facturas", icono: DocumentTextIcon, roles: TODOS },
    ],
  },
  {
    titulo: "Gestión",
    items: [
      { nombre: "Personal", ruta: "/personal", icono: UserGroupIcon, roles: ADMIN },
      { nombre: "Embarcaciones", ruta: "/embarcaciones", icono: CubeIcon, roles: INTERNOS },
      { nombre: "Almacenes", ruta: "/almacen", icono: BuildingStorefrontIcon, roles: INTERNOS },
    ],
  },
  {
    titulo: "Reportes",
    items: [
      { nombre: "Estadísticas", ruta: "/estadisticas", icono: ChartBarIcon, roles: ADMIN },
      { nombre: "Exportar Datos", ruta: "/exportar-datos", icono: ArrowDownTrayIcon, roles: ADMIN },
    ],
  },
];

function useSeccionesDelRol() {
  const { user } = useAuth();
  const rol = user?.rol;
  return SECCIONES.map((seccion) => ({
    ...seccion,
    items: seccion.items.filter((item) => item.roles.includes(rol)),
  })).filter((seccion) => seccion.items.length > 0);
}

const claseEnlace = (activo, colapsado) =>
  `flex items-center rounded-md transition-colors duration-150 ${
    colapsado ? "justify-center h-11 w-11 mx-auto" : "gap-3 px-3 py-2.5"
  } ${activo ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700 hover:text-white"}`;

function MenuEscritorio({ colapsado, onAlternar }) {
  const secciones = useSeccionesDelRol();
  const [ayuda, setAyuda] = useState(null);

  const mostrarAyuda = (e, texto) => {
    if (!colapsado) return;
    const caja = e.currentTarget.getBoundingClientRect();
    setAyuda({ texto, top: caja.top + caja.height / 2 });
  };

  return (
    <aside
      className={`hidden lg:flex flex-col shrink-0 bg-gray-800 text-white sticky top-16 h-[calc(100vh-4rem)] transition-[width] duration-200 ${
        colapsado ? "w-[4.5rem]" : "w-64"
      }`}
      aria-label="Menú principal"
    >
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-2 pt-4" onScroll={() => setAyuda(null)}>
        {secciones.map((seccion, indice) => (
          <div key={seccion.titulo} className="mb-4">
            {colapsado ? (
              indice > 0 && <hr className="border-gray-700 mx-2 mb-3" />
            ) : (
              <h2 className="px-3 mb-2 text-xs uppercase tracking-wide text-gray-400">
                {seccion.titulo}
              </h2>
            )}
            <ul className="space-y-1">
              {seccion.items.map(({ nombre, ruta, icono: Icono, exacto }) => (
                <li key={ruta}>
                  <NavLink
                    to={ruta}
                    end={exacto}
                    aria-label={colapsado ? nombre : undefined}
                    className={({ isActive }) => claseEnlace(isActive, colapsado)}
                    onMouseEnter={(e) => mostrarAyuda(e, nombre)}
                    onMouseLeave={() => setAyuda(null)}
                    onFocus={(e) => mostrarAyuda(e, nombre)}
                    onBlur={() => setAyuda(null)}
                  >
                    <Icono className="w-5 h-5 shrink-0" />
                    {!colapsado && <span className="text-sm font-medium truncate">{nombre}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => {
          setAyuda(null);
          onAlternar();
        }}
        className={`flex items-center border-t border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700 h-12 ${
          colapsado ? "justify-center" : "gap-3 px-5"
        }`}
        aria-label={colapsado ? "Expandir menú" : "Contraer menú"}
        aria-expanded={!colapsado}
      >
        {colapsado ? (
          <ChevronDoubleRightIcon className="w-5 h-5" />
        ) : (
          <>
            <ChevronDoubleLeftIcon className="w-5 h-5" />
            <span className="text-sm">Contraer menú</span>
          </>
        )}
      </button>

      {colapsado && ayuda && (
        <div
          role="tooltip"
          className="fixed left-[4.75rem] z-50 -translate-y-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg pointer-events-none"
          style={{ top: ayuda.top }}
        >
          {ayuda.texto}
        </div>
      )}
    </aside>
  );
}

function MenuMovil({ abierto, onCerrar }) {
  const secciones = useSeccionesDelRol();
  const { pathname } = useLocation();

  useEffect(() => {
    onCerrar();
  }, [pathname, onCerrar]);

  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (e) => e.key === "Escape" && onCerrar();
    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", alPresionar);
    return () => {
      document.body.style.overflow = overflowPrevio;
      window.removeEventListener("keydown", alPresionar);
    };
  }, [abierto, onCerrar]);

  return (
    <div className="lg:hidden" aria-hidden={!abierto}>
      <div
        className={`fixed inset-0 top-16 z-40 bg-gray-900/60 transition-opacity duration-200 ${
          abierto ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onCerrar}
      />
      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-72 max-w-[85vw] bg-gray-800 text-white flex flex-col transform transition-transform duration-200 ease-out ${
          abierto ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Menú principal"
      >
        <div className="flex items-center justify-between px-4 h-12 border-b border-gray-700">
          <span className="text-sm font-semibold">Menú</span>
          <button
            type="button"
            onClick={onCerrar}
            className="p-1 rounded text-gray-300 hover:text-white hover:bg-gray-700"
            aria-label="Cerrar menú"
            tabIndex={abierto ? 0 : -1}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto px-2 pt-4">
          {secciones.map((seccion) => (
            <div key={seccion.titulo} className="mb-4">
              <h2 className="px-3 mb-2 text-xs uppercase tracking-wide text-gray-400">
                {seccion.titulo}
              </h2>
              <ul className="space-y-1">
                {seccion.items.map(({ nombre, ruta, icono: Icono, exacto }) => (
                  <li key={ruta}>
                    <NavLink
                      to={ruta}
                      end={exacto}
                      tabIndex={abierto ? 0 : -1}
                      className={({ isActive }) => claseEnlace(isActive, false)}
                    >
                      <Icono className="w-5 h-5 shrink-0" />
                      <span className="text-sm font-medium">{nombre}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
    </div>
  );
}

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }) {
  return (
    <>
      <MenuEscritorio colapsado={isCollapsed} onAlternar={onToggleCollapse} />
      <MenuMovil abierto={isOpen} onCerrar={onClose} />
    </>
  );
}
