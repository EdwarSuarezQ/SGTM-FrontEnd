import { useEffect, useState } from "react";
import axios from "../api/axios";
import { suscribirServidorLento } from "../api/estadoServidor";

function AvisoServidor() {
  const [visible, setVisible] = useState(false);

  useEffect(() => suscribirServidorLento(setVisible), []);

  useEffect(() => {
    axios.get("/api/health").catch(() => {});
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-md bg-white border border-blue-200 text-gray-800 rounded-lg shadow-lg px-4 py-3 flex items-center gap-3"
    >
      <span className="h-4 w-4 shrink-0 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
      <p className="text-sm">
        Despertando el servidor… La primera carga puede tardar hasta un minuto.
      </p>
    </div>
  );
}

export default AvisoServidor;
