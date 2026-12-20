import { Link } from "react-router-dom";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import Loader from "./Loader";

export default function PaginaFormulario({
  titulo,
  descripcion,
  volverA,
  volverTexto,
  onSubmit,
  guardando = false,
  cargando = false,
  ancho = "max-w-3xl",
  children,
}) {
  return (
    <div className={`${ancho} mx-auto`}>
      <Link
        to={volverA}
        className="inline-flex items-center gap-1 text-sm text-blue-700 hover:text-blue-900 mb-4"
      >
        <ArrowLeftIcon className="h-4 w-4" />
        {volverTexto}
      </Link>

      <h1 className="text-2xl font-bold text-gray-900">{titulo}</h1>
      {descripcion && <p className="text-gray-600 mt-1 mb-6">{descripcion}</p>}

      <form
        onSubmit={onSubmit}
        noValidate
        className={`bg-white rounded-lg shadow-md border border-gray-100 ${descripcion ? "" : "mt-6"}`}
      >
        <div className="p-4 sm:p-6 space-y-4 text-sm">
          {cargando ? (
            <div className="flex justify-center py-16">
              <Loader size="lg" color="text-blue-600" />
            </div>
          ) : (
            children
          )}
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 px-4 sm:px-6 py-4 bg-gray-50 border-t border-gray-100 rounded-b-lg">
          <Link
            to={volverA}
            className="px-4 py-2 text-center bg-white border border-gray-300 hover:bg-gray-100 rounded-md text-sm"
          >
            Cancelar
          </Link>
          <button
            type="submit"
            disabled={guardando || cargando}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-md text-sm flex items-center justify-center"
          >
            <i className="fas fa-save mr-2"></i>
            {guardando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </div>
  );
}
