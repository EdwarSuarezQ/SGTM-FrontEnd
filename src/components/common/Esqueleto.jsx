const ANCHOS = ["w-3/4", "w-1/2", "w-2/3", "w-5/6", "w-1/3"];

export function Bloque({ className = "" }) {
  return <div className={`animate-pulse rounded bg-gray-200 ${className}`} />;
}

function Anunciar({ texto, children, className = "" }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{texto}</span>
      <div aria-hidden="true" className={className}>
        {children}
      </div>
    </div>
  );
}

export function EsqueletoFilasTabla({ columnas, filas = 5, texto = "Cargando registros..." }) {
  return Array.from({ length: filas }, (_, fila) => (
    <tr key={fila}>
      {Array.from({ length: Number(columnas) }, (_, col) => (
        <td key={col} className="px-6 py-4">
          {col === 0 ? (
            <>
              <Bloque className={`h-4 ${ANCHOS[fila % ANCHOS.length]}`} />
              <Bloque className="mt-2 h-3 w-1/2" />
              {fila === 0 && <span className="sr-only">{texto}</span>}
            </>
          ) : (
            <Bloque className={`h-4 ${ANCHOS[(fila + col) % ANCHOS.length]}`} />
          )}
        </td>
      ))}
    </tr>
  ));
}

export function EsqueletoTarjetas({ cantidad = 3, texto = "Cargando registros..." }) {
  return (
    <Anunciar texto={texto} className="divide-y divide-gray-100">
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <Bloque className={`h-4 ${ANCHOS[i % ANCHOS.length]}`} />
              <Bloque className="mt-2 h-3 w-1/3" />
            </div>
            <Bloque className="h-5 w-16 rounded-full" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Bloque className="h-10" />
            <Bloque className="h-10" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Bloque className="h-8" />
            <Bloque className="h-8" />
          </div>
        </div>
      ))}
    </Anunciar>
  );
}

export function EsqueletoEstadisticas({ cantidad = 3, columnas = "lg:grid-cols-3" }) {
  return (
    <Anunciar texto="Cargando estadísticas..." className={`grid grid-cols-1 ${columnas} gap-6 mb-6`}>
      {Array.from({ length: cantidad }, (_, i) => (
        <div key={i} className="bg-white p-5 rounded-lg shadow-md border-l-4 border-gray-200">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <Bloque className="h-3 w-1/2" />
              <Bloque className="mt-3 h-7 w-1/3" />
            </div>
            <Bloque className="h-9 w-9 rounded-md" />
          </div>
          <Bloque className="mt-4 h-3 w-2/3" />
        </div>
      ))}
    </Anunciar>
  );
}

export function EsqueletoFormulario({ campos = 6 }) {
  return (
    <Anunciar texto="Cargando formulario..." className="space-y-5">
      {Array.from({ length: campos }, (_, i) => (
        <div key={i}>
          <Bloque className={`h-3 ${i % 2 ? "w-1/4" : "w-1/5"}`} />
          <Bloque className="mt-2 h-10 w-full rounded-md" />
        </div>
      ))}
    </Anunciar>
  );
}

export function EsqueletoPagina() {
  return (
    <Anunciar texto="Cargando página..." className="max-w-7xl mx-auto px-6 py-6">
      <Bloque className="h-7 w-56 mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="bg-white p-5 rounded-lg shadow-md">
            <Bloque className="h-3 w-1/2" />
            <Bloque className="mt-3 h-7 w-1/3" />
            <Bloque className="mt-4 h-3 w-2/3" />
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg shadow-md p-4 space-y-4">
        <Bloque className="h-10 w-full rounded-md" />
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex gap-6">
            <Bloque className={`h-4 ${ANCHOS[i % ANCHOS.length]}`} />
            <Bloque className="h-4 w-1/5" />
            <Bloque className="h-4 w-1/6" />
          </div>
        ))}
      </div>
    </Anunciar>
  );
}

export function EsqueletoPanel({
  texto = "Cargando...",
  tarjetas = 4,
  columnasTarjetas = "md:grid-cols-2 lg:grid-cols-4",
  paneles = 2,
}) {
  return (
    <Anunciar texto={texto} className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <Bloque className="h-7 w-48" />
      <Bloque className="mt-3 h-4 w-64 mb-8" />
      <div className={`grid grid-cols-1 ${columnasTarjetas} gap-6 mb-6`}>
        {Array.from({ length: tarjetas }, (_, i) => (
          <div key={i} className="bg-white p-5 rounded-lg shadow-md">
            <div className="flex justify-between">
              <Bloque className="h-3 w-1/2" />
              <Bloque className="h-9 w-9 rounded-md" />
            </div>
            <Bloque className="mt-2 h-7 w-1/4" />
            <Bloque className="mt-4 h-3 w-2/3" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Array.from({ length: paneles }, (_, i) => (
          <div key={i} className="bg-white p-5 rounded-lg shadow-md space-y-4">
            <Bloque className="h-5 w-40" />
            {Array.from({ length: 4 }, (_, j) => (
              <div key={j} className="flex items-center gap-3">
                <Bloque className="h-10 w-10 rounded-full" />
                <div className="flex-1">
                  <Bloque className={`h-4 ${ANCHOS[(i + j) % ANCHOS.length]}`} />
                  <Bloque className="mt-2 h-3 w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Anunciar>
  );
}

export function EsqueletoDetalle({ secciones = 2 }) {
  return (
    <Anunciar texto="Cargando detalle...">
      <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
        <div className="flex-1">
          <Bloque className="h-3 w-24" />
          <Bloque className="mt-3 h-7 w-64 max-w-full" />
          <div className="mt-4 flex gap-2">
            <Bloque className="h-5 w-20 rounded-full" />
            <Bloque className="h-5 w-24 rounded-full" />
          </div>
        </div>
        <div className="flex gap-2">
          <Bloque className="h-9 flex-1 sm:w-24 rounded-md" />
          <Bloque className="h-9 flex-1 sm:w-24 rounded-md" />
        </div>
      </div>
      {Array.from({ length: secciones }, (_, i) => (
        <div key={i} className="bg-white rounded-lg shadow-md border border-gray-100 p-4 sm:p-6 mt-6">
          <Bloque className="h-5 w-40 mb-5" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
            {Array.from({ length: 4 }, (_, j) => (
              <div key={j}>
                <Bloque className="h-3 w-24" />
                <Bloque className={`mt-2 h-4 ${ANCHOS[(i + j) % ANCHOS.length]}`} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </Anunciar>
  );
}
