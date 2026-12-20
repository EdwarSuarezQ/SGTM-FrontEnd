import toast from "react-hot-toast";
import AvisoConfirmacion from "../components/common/AvisoConfirmacion";

const ID_AVISO = "confirmacion";
let respuestaPendiente = null;

export function confirmar({ titulo, mensaje = "Esta acción no se puede deshacer.", textoConfirmar = "Eliminar" }) {
  respuestaPendiente?.(false);

  return new Promise((resolver) => {
    const responder = (valor) => {
      if (respuestaPendiente !== responder) return;
      respuestaPendiente = null;
      toast.dismiss(ID_AVISO);
      resolver(valor);
    };
    respuestaPendiente = responder;

    toast.custom(
      (t) => (
        <AvisoConfirmacion
          visible={t.visible}
          titulo={titulo}
          mensaje={mensaje}
          textoConfirmar={textoConfirmar}
          onConfirmar={() => responder(true)}
          onCancelar={() => responder(false)}
        />
      ),
      { id: ID_AVISO, duration: Infinity, position: "top-center" }
    );
  });
}

export function mensajeError(error, porDefecto) {
  const datos = error?.response?.data;
  const primero = datos?.errors && Object.values(datos.errors)[0];
  return primero || datos?.message || porDefecto;
}
