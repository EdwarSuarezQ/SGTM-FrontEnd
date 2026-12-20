import { Country, State } from "country-state-city";
import { getRutaRequest, createRutaRequest, updateRutaRequest } from "../../api/rutas";
import { useFormularioRegistro } from "../../hooks/useFormularioRegistro";
import { TIPOS_RUTA, ESTADOS_RUTA } from "../../utils/opciones";
import RutasForm from "../../components/rutas/RutasForm";

const VACIO = {
  idRuta: "",
  nombre: "",
  origen: "",
  paisOrigen: "",
  estadoOrigen: "",
  destino: "",
  paisDestino: "",
  estadoDestino: "",
  distancia: "",
  duracion: "",
  tipo: "regional",
  estado: "activa",
  viajesAnio: 0,
};

const CAMPOS = Object.keys(VACIO);

const codigoPais = (valor) =>
  Country.getAllCountries().find((p) => p.isoCode === valor || p.name === valor)?.isoCode ?? valor ?? "";

const codigoEstado = (valor, pais) =>
  State.getStatesOfCountry(pais).find((e) => e.isoCode === valor || e.name === valor)?.isoCode ?? valor ?? "";

const nombrePais = (codigo) => Country.getCountryByCode(codigo)?.name ?? codigo;

const nombreEstado = (codigo, pais) => State.getStateByCodeAndCountry(codigo, pais)?.name ?? codigo;

export default function RutaFormulario() {
  const formulario = useFormularioRegistro({
    vacio: VACIO,
    obtener: getRutaRequest,
    crear: createRutaRequest,
    actualizar: updateRutaRequest,
    nombre: "ruta",
    femenino: true,
    rutaLista: "/rutas",
    aFormulario: (ruta) => {
      const datos = Object.fromEntries(CAMPOS.map((campo) => [campo, ruta[campo] ?? VACIO[campo]]));
      const paisOrigen = codigoPais(datos.paisOrigen);
      const paisDestino = codigoPais(datos.paisDestino);
      return {
        ...datos,
        paisOrigen,
        paisDestino,
        estadoOrigen: codigoEstado(datos.estadoOrigen, paisOrigen),
        estadoDestino: codigoEstado(datos.estadoDestino, paisDestino),
      };
    },
    aEnvio: (datos) => ({
      ...datos,
      paisOrigen: nombrePais(datos.paisOrigen),
      paisDestino: nombrePais(datos.paisDestino),
      estadoOrigen: nombreEstado(datos.estadoOrigen, datos.paisOrigen),
      estadoDestino: nombreEstado(datos.estadoDestino, datos.paisDestino),
      distancia: datos.distancia ? parseInt(datos.distancia, 10) : 0,
      viajesAnio: parseInt(datos.viajesAnio, 10) || 0,
    }),
  });

  return (
    <RutasForm
      esEdicion={formulario.esEdicion}
      onGuardar={formulario.guardar}
      guardando={formulario.guardando}
      cargando={formulario.cargando}
      formData={formulario.formData}
      handleInputChange={formulario.handleInputChange}
      opcionesTipos={TIPOS_RUTA}
      opcionesEstados={ESTADOS_RUTA}
    />
  );
}
