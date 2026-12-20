export const sinVacios = (objeto) =>
  Object.fromEntries(
    Object.entries(objeto).filter(([, valor]) => valor !== undefined && valor !== "")
  );

export const idDe = (valor) => valor?._id || valor || "";

export const items = (respuesta) => respuesta?.data?.data?.items || [];
