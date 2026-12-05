import Movimiento from "./Movimiento.js";
const CLAVE_STORAGE = "dawWallet";

function cargarMovimientos() {
  const datosGuardados = localStorage.getItem(CLAVE_STORAGE);
  if (datosGuardados === null) {
    return [];
  }
  const datosWallet = JSON.parse(datosGuardados);
  if (!Array.isArray(datosWallet)) {
    return [];
  }
  return datosWallet.map((e) => {
    new Movimiento(e);
  });
}
function guardarMovimientos(movimientos) {
  const datosPlanos = movimientos.map((m) => m.aObjetoPlano());
  localStorage.setItem(CLAVE_STORAGE, JSON.stringify(datosPlanos));
}

export {cargarMovimientos, guardarMovimientos}