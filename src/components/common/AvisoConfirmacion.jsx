import { useEffect, useRef } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

export default function AvisoConfirmacion({ visible, titulo, mensaje, textoConfirmar, onConfirmar, onCancelar }) {
  const botonCancelar = useRef(null);
  const cancelar = useRef(onCancelar);
  cancelar.current = onCancelar;

  useEffect(() => {
    botonCancelar.current?.focus();
    const alPresionar = (e) => e.key === "Escape" && cancelar.current();
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, []);

  return (
    <div
      role="alertdialog"
      aria-labelledby="aviso-confirmacion-titulo"
      aria-describedby="aviso-confirmacion-mensaje"
      className={`w-[22rem] max-w-[calc(100vw-2rem)] rounded-lg bg-white shadow-lg ring-1 ring-black/5 p-4 transition-all duration-200 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      <div className="flex gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100">
          <ExclamationTriangleIcon className="h-5 w-5 text-red-600" />
        </div>
        <div className="min-w-0">
          <p id="aviso-confirmacion-titulo" className="text-sm font-semibold text-gray-900">
            {titulo}
          </p>
          <p id="aviso-confirmacion-mensaje" className="mt-1 text-sm text-gray-600">
            {mensaje}
          </p>
        </div>
      </div>
      <div className="mt-4 flex justify-end gap-2">
        <button
          ref={botonCancelar}
          type="button"
          onClick={onCancelar}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={onConfirmar}
          className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          {textoConfirmar}
        </button>
      </div>
    </div>
  );
}
