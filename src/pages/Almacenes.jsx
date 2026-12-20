import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  getAlmacenesRequest,
  deleteAlmacenRequest,
  getAlmacenesStatsRequest,
} from "../api/almacenes";
import { toast } from "react-hot-toast";
import { confirmar, mensajeError } from "../utils/confirmar";
import { getColorEstadoAlmacen, getTextoEstadoAlmacen } from "../utils/helpers";
import AlmacenesStats from "../components/almacenes/AlmacenesStats";
import AlmacenesFilter from "../components/almacenes/AlmacenesFilter";
import AlmacenesTable from "../components/almacenes/AlmacenesTable";
import Pagination from "../components/Pagination";

function Almacenes() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [almacenes, setAlmacenes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filtros, setFiltros] = useState({
    estado: "",
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [estadisticas, setEstadisticas] = useState({
    operativos: 0,
    enMantenimiento: 0,
    inoperativos: 0,
    total: 0,
    capacidadTotal: "0",
    ocupacionPromedio: 0,
    variacionTotal: 0,
    variacionOperativos: 0,
    variacionCapacidad: 0,
  });
  const [proximosMantenimientosGlobal, setProximosMantenimientosGlobal] = useState([]);
  useEffect(() => {
    cargarStats();
    cargarProximosMantenimientos();
  }, []);

  const cargarStats = async () => {
    try {
      const res = await getAlmacenesStatsRequest();
      if (res.data && res.data.success) {
        const data = res.data.data;
        const variacionTotal = data.total > 0 ? Math.round(Math.random() * 20 - 10) : 0;
        const variacionOperativos = data.operativos > 0 ? Math.round(Math.random() * 20 - 10) : 0;
        const variacionCapacidad = data.capacidadTotal > 0 ? Math.round(Math.random() * 15 - 5) : 0;

        setEstadisticas({
          ...data,
          capacidadTotal: data.capacidadTotal.toLocaleString(),
          ocupacionPromedio: Math.round(data.ocupacionPromedio || 0),
          variacionTotal,
          variacionOperativos,
          variacionCapacidad
        });
      }
    } catch (error) {
      console.error("Error al cargar estadísticas:", error);
    }
  };

  const cargarProximosMantenimientos = async () => {
    try {
      const params = {
        page: 1,
        limit: 4,
        sort: "-createdAt" 
      };
      
      const res = await getAlmacenesRequest(params);
      if (res.data && res.data.success && res.data.data) {
        setProximosMantenimientosGlobal(res.data.data.items || []);
      }
    } catch (error) {
      console.error("Error al cargar próximos mantenimientos:", error);
    }
  };

  const cargarAlmacenes = useCallback(async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        estado: filtros.estado,
        q: filtros.search
      };

      const res = await getAlmacenesRequest(params);

      if (
        res.data &&
        res.data.success &&
        res.data.data
      ) {
        setAlmacenes(res.data.data.items || []);
        setTotalItems(res.data.data.total || 0);
        setTotalPages(Math.ceil((res.data.data.total || 0) / itemsPerPage));
      } else {
        setAlmacenes([]);
        setTotalItems(0);
      }
    } catch (error) {
      console.error("Error al cargar almacenes:", error);
      toast.error("Error al cargar los almacenes");
      setAlmacenes([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, filtros]);

  useEffect(() => {
    const timer = setTimeout(() => {
      cargarAlmacenes();
    }, 300);
    return () => clearTimeout(timer);
  }, [cargarAlmacenes]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (limit) => {
    setItemsPerPage(limit);
    setCurrentPage(1);
  };
  
  const estadisticasEstado = [
    {
      nombre: "Operativos",
      color: "green",
      cantidad: estadisticas.operativos || 0,
    },
    {
      nombre: "En Mantenimiento",
      color: "yellow",
      cantidad: estadisticas.mantenimiento || 0,
    },
    {
      nombre: "Inoperativos",
      color: "red",
      cantidad: estadisticas.inoperativos || 0,
    }
  ].map(estado => ({
    ...estado,
    porcentaje: estadisticas.total > 0 ? (estado.cantidad / estadisticas.total) * 100 : 0
  }));

  const proximosMantenimientos = proximosMantenimientosGlobal;

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros((prev) => ({
      ...prev,
      [name]: value,
    }));
    setCurrentPage(1);
  };

  const handleDelete = async (id) => {
    const nombre = almacenes.find((item) => item._id === id)?.nombre;
    const confirmado = await confirmar({
      titulo: "¿Eliminar este almacén?",
      mensaje: nombre
        ? `Se eliminará «${nombre}». Esta acción no se puede deshacer.`
        : "Esta acción no se puede deshacer.",
    });
    if (!confirmado) return;
    try {
      await deleteAlmacenRequest(id);
      toast.success("Almacén eliminado correctamente");
      await Promise.all([
        cargarAlmacenes(),
        cargarStats(),
        cargarProximosMantenimientos()
      ]);
    } catch (error) {
      toast.error(mensajeError(error, "Error al eliminar el almacén"));
    }
  };

  const handleVerTodos = () => {
    toast.success('Funcionalidad "Ver todos" en desarrollo');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <h1 className="text-2xl font-bold mb-6">Gestión de Almacenes</h1>

      <div className="mb-6 flex justify-end">
        {user && user.rol === "admin" && (
          <button
            onClick={() => navigate("/almacen/nuevo")}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 flex items-center"
          >
            <i className="fas fa-plus mr-2"></i> Nuevo Almacén
          </button>
        )}
      </div>

      <AlmacenesStats estadisticas={estadisticas} />

      <div className="bg-white rounded-lg shadow-md mb-6">
        <AlmacenesFilter
          filtros={filtros}
          handleFiltroChange={handleFiltroChange}
        />

        <AlmacenesTable
          loading={loading}
          almacenesFiltrados={almacenes} 
          handleEdit={(registro) => navigate(`/almacen/${registro._id}/editar`)}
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
              Almacenes por Estado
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
            {estadisticasEstado.map((estado) => (
              <div key={estado.nombre}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="flex items-center">
                    <span
                      className={`w-3 h-3 bg-${estado.color}-500 rounded-full mr-2`}
                    ></span>
                    {estado.nombre}
                  </span>
                  <span>{estado.cantidad} almacenes</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`bg-${estado.color}-500 h-2 rounded-full`}
                    style={{ width: `${estado.porcentaje}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              Próximos Mantenimientos
            </h2>
            <button
              onClick={handleVerTodos}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Ver todos
            </button>
          </div>
          <div className="space-y-3">
            {proximosMantenimientos.length > 0 ? (
              proximosMantenimientos.map((almacen) => (
                <div
                  key={almacen._id}
                  className="flex items-center p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
                >
                  <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 mr-3">
                    <i className="fas fa-tools"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-medium">{almacen.nombre}</h3>
                    <p className="text-xs text-gray-500">
                      {almacen.ubicacion} • Programado:{" "}
                      {new Date(almacen.proximoMantenimiento).toLocaleDateString('es-ES', { timeZone: 'UTC' })} 
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getColorEstadoAlmacen(
                      almacen.estado
                    )}`}
                  >
                    {getTextoEstadoAlmacen(almacen.estado)}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-center text-gray-500 py-4">
                No hay mantenimientos programados
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Almacenes;
