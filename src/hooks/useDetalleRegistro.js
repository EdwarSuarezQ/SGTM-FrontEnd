import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { confirmar, mensajeError } from "../utils/confirmar";

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

export function useDetalleRegistro(opciones) {
  const { id } = useParams();
  const navigate = useNavigate();
  const opcionesRef = useRef(opciones);
  opcionesRef.current = opciones;

  const [registro, setRegistro] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    const { obtener, nombre, femenino, rutaLista } = opcionesRef.current;
    let activo = true;
    setCargando(true);
    obtener(id)
      .then((res) => {
        if (activo) setRegistro(res.data?.data ?? res.data);
      })
      .catch(() => {
        if (!activo) return;
        toast.error(`No se encontró ${femenino ? "la" : "el"} ${nombre}`);
        navigate(rutaLista, { replace: true });
      })
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [id, navigate]);

  const eliminar = async () => {
    const { eliminar: borrar, nombre, femenino, rutaLista, describir } = opcionesRef.current;
    const articulo = femenino ? "la" : "el";
    const descripcion = registro ? describir(registro) : "";
    const confirmado = await confirmar({
      titulo: `¿Eliminar ${femenino ? "esta" : "este"} ${nombre}?`,
      mensaje: descripcion
        ? `Se eliminará «${descripcion}». Esta acción no se puede deshacer.`
        : "Esta acción no se puede deshacer.",
    });
    if (!confirmado) return;
    setEliminando(true);
    try {
      await borrar(id);
      toast.success(`${capitalizar(nombre)} eliminad${femenino ? "a" : "o"} correctamente`);
      navigate(rutaLista, { replace: true });
    } catch (error) {
      toast.error(mensajeError(error, `Error al eliminar ${articulo} ${nombre}`));
      setEliminando(false);
    }
  };

  return { id, registro, cargando, eliminando, eliminar };
}
