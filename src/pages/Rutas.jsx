import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  getRutasRequest,
  deleteRutaRequest,
  getRutasStatsRequest,
} from "../api/rutas";
import { toast } from "react-hot-toast";
import { confirmar, mensajeError } from "../utils/confirmar";
import {
  getColorEstadoRuta,
  getEstadoTextRuta,
  getTipoTextRuta,
} from "../utils/helpers";
import RutasStats from "../components/rutas/RutasStats";
import RutasFilter from "../components/rutas/RutasFilter";
import RutasTable from "../components/rutas/RutasTable";
import Pagination from "../components/Pagination";

function Rutas() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [rutas, setRutas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtros, setFiltros] = useState({
    tipo: "",
    estado: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [stats, setStats] = useState({
    total: 0,
    activas: 0,
    internacionales: 0,
    regionales: 0,
    costeras: 0,
    totalViajes: 0
  });
  const [proximasSalidasGlobal, setProximasSalidasGlobal] = useState([]);
  const opcionesTipos = [
    { value: "internacional", label: "Internacional" },
    { value: "regional", label: "Regional" },
    { value: "costera", label: "Costera" },
  ];

  const opcionesEstados = [
    { value: "activa", label: "Activa" },
    { value: "pendiente", label: "Pendiente" },
    { value: "completada", label: "Completada" },
    { value: "inactiva", label: "Inactiva" },
  ];

  useEffect(() => {
    cargarStats();
    cargarProximasSalidas();
  }, []);

  const cargarStats = async () => {
    try {
      const res = await getRutasStatsRequest();
      if (res.data && res.data.success) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error("Error al cargar estadísticas:", error);
    }
  };

  const cargarProximasSalidas = async () => {
    try {
      const params = {
        page: 1,
        limit: 4,
        sort: "-createdAt",
        estado: "activa"
      };
      
      const res = await getRutasRequest(params);
      if (res.data && res.data.success && res.data.data) {
        setProximasSalidasGlobal(res.data.data.items || []);
      }
    } catch (error) {
      console.error("Error al cargar próximas salidas:", error);
    }
  };

  const cargarRutas = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        tipo: filtros.tipo,
        estado: filtros.estado,
        q: filtros.search
      };

      const res = await getRutasRequest(params);

      if (
        res.data &&
        res.data.success &&
        res.data.data
      ) {
        setRutas(res.data.data.items || []);
        setTotalItems(res.data.data.total || 0);
        setTotalPages(Math.ceil((res.data.data.total || 0) / itemsPerPage));
      } else {
        setRutas([]);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Error al cargar rutas:", error);
      toast.error("Error al cargar las rutas");
      setRutas([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, filtros]);

  useEffect(() => {
    const timer = setTimeout(() => {
      cargarRutas();
    }, 300);
    return () => clearTimeout(timer);
  }, [cargarRutas]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (limit) => {
    setItemsPerPage(limit);
    setCurrentPage(1);
  };
  const calcularEstadisticas = () => {
    const rutasActivas = stats.activas || 0;
    const rutasTotales = stats.total || 0;
    const distanciaTotal = stats.distanciaTotal || 0;
    const distanciaPromedio = stats.distanciaPromedio || 0;
    const totalViajes = stats.totalViajes || 0;
    const tiposDistribucion = {
      internacional: stats.internacionales || 0,
      regional: stats.regionales || 0,
      costera: stats.costeras || 0,
    };
    const variacionViajes = 0; 

    return {
      rutasActivas,
      rutasTotales,
      distanciaTotal: distanciaTotal.toLocaleString(),
      distanciaPromedio: Math.round(distanciaPromedio).toLocaleString(),
      totalViajes: totalViajes.toLocaleString(),
      tiposDistribucion,
      variacionViajes,
      porcentajeActivas:
        rutasTotales > 0 ? Math.round((rutasActivas / rutasTotales) * 100) : 0,
    };
  };
  const statsDisplay = calcularEstadisticas();
  const proximasSalidas = proximasSalidasGlobal;

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1);
  };
  const handleVerTodas = () => {
    toast.success('Funcionalidad "Ver todas" en desarrollo');
  };

  const handleDelete = async (id) => {
    const nombre = rutas.find((item) => item._id === id)?.nombre;
    const confirmado = await confirmar({
      titulo: "¿Eliminar esta ruta?",
      mensaje: nombre
        ? `Se eliminará «${nombre}». Esta acción no se puede deshacer.`
        : "Esta acción no se puede deshacer.",
    });
    if (!confirmado) return;
    try {
      await deleteRutaRequest(id);
      toast.success("Ruta eliminada correctamente");
      await Promise.all([
        cargarRutas(),
        cargarStats(),
        cargarProximasSalidas()
      ]);
    } catch (error) {
      toast.error(mensajeError(error, "Error al eliminar la ruta"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">Gestión de Rutas</h1>

      <div className="mb-6 flex justify-end">
        {user && user.rol === "admin" && (
          <button
            onClick={() => navigate("/rutas/nueva")}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <i className="fas fa-plus mr-2"></i> Nueva Ruta
          </button>
        )}
      </div>

      <RutasStats stats={statsDisplay} />

      <div className="bg-white rounded-lg shadow-md mb-6">
        <RutasFilter
          filtros={filtros}
          handleFiltroChange={handleFiltroChange}
          opcionesTipos={opcionesTipos}
          opcionesEstados={opcionesEstados}
        />

        <RutasTable
          loading={loading}
          rutasFiltradas={rutas} 
          handleEdit={(registro) => navigate(`/rutas/${registro._id}/editar`)}
          handleDelete={handleDelete}
          user={user}
        />

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          onPageChange={handlePageChange}
          onItemsPerPageChange={handleItemsPerPageChange}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Rutas por Tipo
            </h2>
            <div className="text-sm text-gray-500">
              <select className="border-none text-sm bg-transparent">
                <option>Este Año</option>
                <option>Últimos 6 meses</option>
                <option>Total</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            {Object.entries(statsDisplay.tiposDistribucion).map(([tipo, cantidad]) => {
              const porcentaje =
                statsDisplay.rutasTotales > 0
                  ? (cantidad / statsDisplay.rutasTotales) * 100
                  : 0;
              const colorMap = {
                internacional: "purple",
                regional: "blue",
                costera: "teal",
              };
              const color = colorMap[tipo] || "gray";

              return (
                <div key={tipo}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="flex items-center">
                      <span
                        className={`w-3 h-3 bg-${color}-500 rounded-full mr-2`}
                      ></span>
                      {getTipoTextRuta(tipo)}
                    </span>
                    <span>{cantidad} rutas</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`bg-${color}-500 h-2 rounded-full`}
                      style={{ width: `${porcentaje}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Próximas Salidas
            </h2>
            <button
              onClick={handleVerTodas}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Ver todas
            </button>
          </div>
          <div className="space-y-3">
            {proximasSalidas.length > 0 ? (
              proximasSalidas.map((ruta) => (
                <div
                  key={ruta._id}
                  className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                >
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                    <i className="fas fa-route"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">
                      {ruta.idRuta} - {ruta.origen} a {ruta.destino}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Duración: {ruta.duracion}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColorEstadoRuta(
                      ruta.estado
                    )}`}
                  >
                    {getEstadoTextRuta(ruta.estado)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-4">
                No hay próximas salidas programadas
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Rutas;
