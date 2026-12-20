import { useEffect, useState } from "react";
import { getEmbarqueRequest, createEmbarqueRequest, updateEmbarqueRequest } from "../../api/embarques";
import { getEmbarcacionesRequest } from "../../api/embarcaciones";
import { getRutasRequest } from "../../api/rutas";
import { getAlmacenesRequest } from "../../api/almacenes";
import { getPersonalRequest } from "../../api/personal";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { aFechaInput } from "../../utils/fechas";
import { idDe, items, sinVacios } from "../../utils/limpiar";
import EmbarquesForm from "../../components/embarques/EmbarquesForm";

const VACIO = {
  numeroGuia: "",
  cliente: "",
  embarcacionId: "",
  rutaId: "",
  almacenId: "",
  supervisorId: "",
  origen: "",
  destino: "",
  fechaSalida: "",
  fechaEstimada: "",
  tipoCarga: "seco",
  estado: "pendiente",
  peso: "",
  volumen: "",
  valorDeclarado: "",
  observaciones: "",
};

const numeroOpcional = (valor) => (valor === "" || valor === null ? undefined : Number(valor));

const validar = (datos) => {
  if (datos.fechaSalida && datos.fechaEstimada && datos.fechaEstimada < datos.fechaSalida) {
    return "La fecha estimada debe ser posterior a la fecha de salida";
  }
  return null;
};

export default function EmbarqueFormulario() {
  const [catalogos, setCatalogos] = useState({
    embarcaciones: [],
    rutas: [],
    almacenes: [],
    personal: [],
  });

  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getEmbarqueRequest,
    crear: createEmbarqueRequest,
    actualizar: updateEmbarqueRequest,
    nombre: "embarque",
    rutaLista: "/embarques",
    validar,
    aFormulario: (embarque) => ({
      numeroGuia: embarque.numeroGuia || "",
      cliente: embarque.cliente || "",
      embarcacionId: idDe(embarque.embarcacionId),
      rutaId: idDe(embarque.rutaId),
      almacenId: idDe(embarque.almacenId),
      supervisorId: idDe(embarque.supervisorId),
      origen: embarque.origen || "",
      destino: embarque.destino || "",
      fechaSalida: aFechaInput(embarque.fechaSalida),
      fechaEstimada: aFechaInput(embarque.fechaEstimada),
      tipoCarga: embarque.tipoCarga || "seco",
      estado: embarque.estado || "pendiente",
      peso: embarque.peso ?? "",
      volumen: embarque.volumen ?? "",
      valorDeclarado: embarque.valorDeclarado ?? "",
      observaciones: embarque.observaciones || "",
    }),
    aEnvio: (datos) =>
      sinVacios({
        numeroGuia: datos.numeroGuia.trim(),
        cliente: datos.cliente.trim(),
        embarcacionId: datos.embarcacionId,
        rutaId: datos.rutaId,
        almacenId: datos.almacenId,
        supervisorId: datos.supervisorId,
        origen: datos.origen.trim(),
        destino: datos.destino.trim(),
        tipoCarga: datos.tipoCarga,
        estado: datos.estado === "completado" ? "entregado" : datos.estado || "pendiente",
        fechaSalida: new Date(datos.fechaSalida).toISOString(),
        fechaEstimada: datos.fechaEstimada ? new Date(datos.fechaEstimada).toISOString() : undefined,
        peso: numeroOpcional(datos.peso),
        volumen: numeroOpcional(datos.volumen),
        valorDeclarado: numeroOpcional(datos.valorDeclarado),
        observaciones: datos.observaciones.trim(),
      }),
  });

  useEffect(() => {
    Promise.allSettled([
      getEmbarcacionesRequest({ limit: 100 }),
      getRutasRequest({ limit: 100 }),
      getAlmacenesRequest({ limit: 100 }),
      getPersonalRequest({ limit: 100, estado: "activo" }),
    ]).then(([embarcaciones, rutas, almacenes, personal]) => {
      const lista = (resultado) => (resultado.status === "fulfilled" ? items(resultado.value) : []);
      setCatalogos({
        embarcaciones: lista(embarcaciones),
        rutas: lista(rutas),
        almacenes: lista(almacenes).filter((a) => a.estado === "operativo"),
        personal: lista(personal),
      });
    });
  }, []);

  const { setFormData } = formulario;
  const handleRutaChange = (e) => {
    const rutaId = e.target.value;
    const ruta = catalogos.rutas.find((r) => r._id === rutaId);
    setFormData((prev) => ({
      ...prev,
      rutaId,
      origen: ruta ? ruta.origen : "",
      destino: ruta ? ruta.destino : "",
    }));
  };

  return (
    <EmbarquesForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
      handleRutaChange={handleRutaChange}
      embarcaciones={catalogos.embarcaciones}
      rutas={catalogos.rutas}
      almacenes={catalogos.almacenes}
      personal={catalogos.personal}
    />
  );
}
