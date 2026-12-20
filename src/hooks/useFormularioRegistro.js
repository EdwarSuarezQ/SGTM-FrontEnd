import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1);

export function useFormularioRegistro(opciones) {
  const { id } = useParams();
  const navigate = useNavigate();
  const opcionesRef = useRef(opciones);
  opcionesRef.current = opciones;

  const [formData, setFormData] = useState(opciones.vacio);
  const [registro, setRegistro] = useState(null);
  const [cargando, setCargando] = useState(Boolean(id));
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!id) return;
    const { obtener, vacio, aFormulario, nombre, femenino, rutaLista } = opcionesRef.current;
    let activo = true;
    obtener(id)
      .then((res) => {
        if (!activo) return;
        const datos = res.data?.data ?? res.data;
        setRegistro(datos);
        setFormData({ ...vacio, ...aFormulario(datos) });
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const guardar = async () => {
    const { crear, actualizar, aEnvio, validar, nombre, femenino, rutaLista } = opcionesRef.current;
    const terminacion = femenino ? "a" : "o";
    const errorValidacion = validar?.(formData);
    if (errorValidacion) {
      toast.error(errorValidacion);
      return;
    }
    setGuardando(true);
    try {
      const datos = aEnvio ? aEnvio(formData, registro) : formData;
      if (id) {
        await actualizar(id, datos);
        toast.success(`${capitalizar(nombre)} actualizad${terminacion} correctamente`);
      } else {
        await crear(datos);
        toast.success(`${capitalizar(nombre)} cread${terminacion} correctamente`);
      }
      navigate(rutaLista);
    } catch (error) {
      const errores = error.response?.data?.errors;
      const detalle = errores ? Object.values(errores)[0] : null;
      toast.error(detalle || error.response?.data?.message || `Error al guardar ${femenino ? "la" : "el"} ${nombre}`);
    } finally {
      setGuardando(false);
    }
  };

  return {
    id,
    esEdicion: Boolean(id),
    registro,
    formData,
    setFormData,
    handleInputChange,
    guardar,
    cargando,
    guardando,
  };
}
