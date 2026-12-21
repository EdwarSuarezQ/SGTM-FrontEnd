import { Link } from "react-router-dom";
import { ArrowLeftIcon, PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { EsqueletoDetalle } from "./Esqueleto";

const vacio = (valor) => valor === null || valor === undefined || valor === "";

export function Insignia({ clase, children }) {
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${clase}`}>
      {children}
    </span>
  );
}

export default function PaginaDetalle({
  etiqueta,
  titulo,
  subtitulo,
  insignias = [],
  secciones = [],
  volverA,
  volverTexto,
  rutaEditar,
  puedeEditar = false,
  puedeEliminar = false,
  onEliminar,
  eliminando = false,
  cargando = false,
}) {
  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to={volverA}
        className="inline-flex items-center gap-1 text-sm text-blue-700 hover:text-blue-900 mb-4"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        {volverTexto}
      </Link>

      {cargando ? (
        <EsqueletoDetalle />
      ) : (
        <>
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-500">{etiqueta}</p>
              <h1 className="text-2xl font-bold text-gray-900 break-words">{titulo}</h1>
              {subtitulo && <p className="text-gray-600 mt-1">{subtitulo}</p>}
              {insignias.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {insignias.map((insignia) => (
                    <Insignia key={insignia.texto} clase={insignia.clase}>
                      {insignia.texto}
                    </Insignia>
                  ))}
                </div>
              )}
            </div>

            {(puedeEditar || puedeEliminar) && (
              <div className="flex gap-2 shrink-0">
                {puedeEditar && (
                  <Link
                    to={rutaEditar}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium"
                  >
                    <PencilSquareIcon className="h-4 w-4" />
                    Editar
                  </Link>
                )}
                {puedeEliminar && (
                  <button
                    type="button"
                    onClick={onEliminar}
                    disabled={eliminando}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 bg-white border border-red-300 text-red-700 hover:bg-red-50 rounded-md text-sm font-medium disabled:opacity-60"
                  >
                    <TrashIcon className="h-4 w-4" />
                    {eliminando ? "Eliminando..." : "Eliminar"}
                  </button>
                )}
              </div>
            )}
          </div>

          {secciones.map((seccion) => (
            <section
              key={seccion.titulo}
              className="bg-white rounded-lg shadow-md border border-gray-100 p-4 sm:p-6 mt-6"
            >
              <h2 className="text-base font-semibold text-gray-900 mb-4">{seccion.titulo}</h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {seccion.campos.map((campo) => (
                  <div key={campo.etiqueta} className={campo.completo ? "sm:col-span-2" : ""}>
                    <dt className="text-xs font-medium uppercase tracking-wide text-gray-500">
                      {campo.etiqueta}
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900 break-words whitespace-pre-line">
                      {vacio(campo.valor) ? (
                        <span className="text-gray-400">Sin registrar</span>
                      ) : campo.enlace ? (
                        <Link to={campo.enlace} className="text-blue-700 hover:text-blue-900 hover:underline">
                          {campo.valor}
                        </Link>
                      ) : (
                        campo.valor
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
