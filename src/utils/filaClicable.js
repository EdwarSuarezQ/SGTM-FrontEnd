const CONTROLES = "button, a, input, select, textarea, label";

export const CLASE_FILA_CLICABLE =
  "cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500";

export const filaClicable = (abrir, descripcion) => ({
  tabIndex: 0,
  "aria-label": descripcion ? `Ver detalle de ${descripcion}` : "Ver detalle",
  onClick: (e) => {
    if (e.target.closest(CONTROLES)) return;
    abrir();
  },
  onKeyDown: (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrir();
    }
  },
});
