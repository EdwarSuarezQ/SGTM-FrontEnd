import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  getEmbarquesRequest,
  deleteEmbarqueRequest,
  getEmbarquesStatsRequest,
} from "../api/embarques";
import { toast } from "react-hot-toast";
import { confirmar, mensajeError } from "../utils/confirmar";
import {
  formatDate,
  getColorEstadoEmbarque,
  getTextoEstadoEmbarque,
} from "../utils/helpers";
import EmbarquesStats from "../components/embarques/EmbarquesStats";
import EmbarquesFilter from "../components/embarques/EmbarquesFilter";
import EmbarquesTable from "../components/embarques/EmbarquesTable";
import Pagination from "../components/Pagination";
const calcularEmbarquesRetraso = (embarques) => {
  const hoy = new Date();
  return embarques.filter((embarque) => {
    if (embarque.estado === "entregado" || embarque.estado === "cancelado")
      return false;
    if (!embarque.fechaEstimada) return false;

    const fechaEstimada = new Date(embarque.fechaEstimada);
    return fechaEstimada < hoy;
  }).length;
};
const BarraProgreso = ({ porcentaje, color }) => (
  <div className="w-full bg-gray-200 rounded-full h-2">
    <div
      className={`h-2 rounded-full bg-${color}-500`}
      style={{ width: `${porcentaje}%` }}
    ></div>
  </div>
);

function Embarques() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [embarques, setEmbarques] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtros, setFiltros] = useState({
    estado: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [stats, setStats] = useState({
    total: 0,
    totalPeso: 0,
    avgPeso: 0,
    pendientes: 0,
    enTransito: 0,
    enAduana: 0,
    entregados: 0
  });
  const [proximosEmbarquesGlobal, setProximosEmbarquesGlobal] = useState([]);

  useEffect(() => {
    cargarStats();
    cargarProximosEmbarques();
  }, []);

  const cargarStats = async () => {
    try {
      const res = await getEmbarquesStatsRequest();
      if (res.data && res.data.success) {
        setStats(res.data.data);
      }
    } catch (error) {
      console.error("Error al cargar estadísticas:", error);
    }
  };

  const cargarProximosEmbarques = async () => {
    try {
      const params = {
        page: 1,
        limit: 4,
        sort: "fechaEstimada",
        estado: "en-transito"
      };
      
      const res = await getEmbarquesRequest(params);
      if (res.data && res.data.success && res.data.data) {
        setProximosEmbarquesGlobal(res.data.data.items || []);
      }
    } catch (error) {
      console.error("Error al cargar próximos embarques:", error);
    }
  };

  const cargarEmbarques = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        estado: filtros.estado,
        search: filtros.search
      };

      const res = await getEmbarquesRequest(params);

      if (
        res.data &&
        res.data.success &&
        res.data.data
      ) {
        setEmbarques(res.data.data.items || []);
        setTotalItems(res.data.data.total || 0);
        setTotalPages(Math.ceil((res.data.data.total || 0) / itemsPerPage));
      } else {
        setEmbarques([]);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Error al cargar embarques:", error);
      toast.error("Error al cargar los embarques");
      setEmbarques([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, filtros]);

  useEffect(() => {
    const timer = setTimeout(() => {
      cargarEmbarques();
    }, 300);
    return () => clearTimeout(timer);
  }, [cargarEmbarques]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (limit) => {
    setItemsPerPage(limit);
    setCurrentPage(1);
  };
  const embarquesActivos = (stats.enTransito || 0) + (stats.enAduana || 0) + (stats.pendientes || 0);

  const entregasATiempo = stats.total > 0 ? Math.round((stats.entregados / stats.total) * 100) : 0;
  const pesoTotal = stats.totalPeso || 0;
  const totalEmbarquesGlobal = stats.total || 0;
  const porcentajeActivos =
    totalEmbarquesGlobal > 0
      ? Math.round((embarquesActivos / totalEmbarquesGlobal) * 100)
      : 0;
  const variacionPeso = stats.avgPeso > 0 
    ? Math.round(((stats.totalPeso - stats.avgPeso) / stats.avgPeso) * 100) 
    : 0;
  const embarquesRetraso = calcularEmbarquesRetraso(embarques); 
  
  const proximosEmbarques = proximosEmbarquesGlobal;
  const estadisticasPorEstado = [
    {
      nombre: "En tránsito",
      color: "blue",
      cantidad: stats.enTransito,
    },
    {
      nombre: "Entregados",
      color: "green",
      cantidad: stats.entregados,
    },
    {
      nombre: "Pendientes",
      color: "gray",
      cantidad: stats.pendientes,
    },
    {
      nombre: "En retraso",
      color: "red",
      cantidad: embarquesRetraso,
    },
  ];

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1); 
  };

  const handleDelete = async (id) => {
    const nombre = embarques.find((item) => item._id === id)?.numeroGuia;
    const confirmado = await confirmar({
      titulo: "¿Eliminar este embarque?",
      mensaje: nombre
        ? `Se eliminará «${nombre}». Esta acción no se puede deshacer.`
        : "Esta acción no se puede deshacer.",
    });
    if (!confirmado) return;
    try {
      await deleteEmbarqueRequest(id);
      toast.success("Embarque eliminado correctamente");
      await Promise.all([
        cargarEmbarques(),
        cargarStats(),
        cargarProximosEmbarques()
      ]);
    } catch (error) {
      toast.error(mensajeError(error, "Error al eliminar el embarque"));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">Gestión de Embarques</h1>

      <div className="mb-6 flex justify-end">
        {user && user.rol === "admin" && (
          <button
            onClick={() => navigate("/embarques/nuevo")}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <i className="fas fa-plus mr-2"></i> Nuevo Embarque
          </button>
        )}
      </div>

      <EmbarquesStats
        embarquesActivos={embarquesActivos}
        entregasATiempo={entregasATiempo}
        pesoTotal={pesoTotal}
        porcentajeActivos={porcentajeActivos}
        variacionPeso={variacionPeso}
      />

      <div className="bg-white rounded-lg shadow-md mb-6">
        <EmbarquesFilter
          filtros={filtros}
          handleFiltroChange={handleFiltroChange}
        />

        <EmbarquesTable
          loading={loading}
          embarquesFiltrados={embarques} 
          handleEdit={(registro) => navigate(`/embarques/${registro._id}/editar`)}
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
              Embarques por Estado
            </h2>
            <div className="text-sm text-gray-500">
              <select className="border-none text-sm bg-transparent">
                <option>Este Mes</option>
                <option>Este Trimestre</option>
                <option>Este Año</option>
              </select>
            </div>
          </div>
          <div className="space-y-4">
            {estadisticasPorEstado.map((estado, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center">
                    <span
                      className={`w-3 h-3 bg-${estado.color}-500 rounded-full mr-2`}
                    ></span>
                    {estado.nombre}
                  </span>
                  <span>{estado.cantidad} embarques</span>
                </div>
                <BarraProgreso
                  porcentaje={
                    totalEmbarquesGlobal > 0
                      ? (estado.cantidad / totalEmbarquesGlobal) * 100
                      : 0
                  }
                  color={estado.color}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Próximas Llegadas
            </h2>
            <button className="text-blue-600 hover:text-blue-800 text-sm">
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {proximosEmbarques.length > 0 ? (
              proximosEmbarques.map((embarque) => (
                <div
                  key={embarque._id}
                  className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                >
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 mr-3">
                    <i className="fas fa-shipping-fast"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">
                      {embarque.numeroGuia} - {embarque.cliente}
                    </h3>
                    <p className="text-xs text-gray-500">
                      ETA: {formatDate(embarque.fechaEstimada)} -{" "}
                      {embarque.origen} a {embarque.destino}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColorEstadoEmbarque(
                      embarque.estado
                    )}`}
                  >
                    {getTextoEstadoEmbarque(embarque.estado)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-4">
                No hay próximas llegadas programadas
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Embarques;
