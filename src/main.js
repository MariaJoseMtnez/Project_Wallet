import Movimiento from "./Movimiento.js";
import { cargarMovimientos, guardarMovimientos } from "./storage.js";
import { pintarMovimientos, pintarResumen } from "./ui.js";

let movimientos = cargarMovimientos();

const formulario = document.querySelector("#form-movimiento");
const conceptoInput = document.querySelector("#concepto");
const importeInput = document.querySelector("#importe");
const tipoSelect = document.querySelector("#tipo");
const categoriaSelect = document.querySelector("#categoria");
const mensajeError = document.querySelector("#mensaje-error");
const ulMovimientos = document.querySelector("#lista-movimientos");

function actualizarPantalla() {
  pintarMovimientos(movimientos);
  pintarResumen(movimientos);
}

// 1. Alta de nuevo movimiento
formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const concepto = conceptoInput.value.trim();
  const importe = Number(importeInput.value);
  const tipo = tipoSelect.value;
  const categoria = categoriaSelect.value;

  if (concepto === "" || categoria === "" || tipo === "" || importe <= 0) {
    mensajeError.textContent = "Error: rellena todos los campos y pon un importe mayor que 0.";
    return;
  }

  mensajeError.textContent = "";

  const nuevoMovimiento = new Movimiento({
    id: Date.now(),
    concepto,
    importe,
    tipo,
    categoria,
  });

  movimientos.push(nuevoMovimiento);
  guardarMovimientos(movimientos);
  actualizarPantalla();
  formulario.reset();
});

ulMovimientos.addEventListener("click", (e) => {
  if (!e.target.matches(".btn-borrar")) return;

  const liPadre = e.target.closest("li");
  if (!liPadre) return;

  const idBorrar = Number(liPadre.dataset.id);
  movimientos = movimientos.filter((m) => m.id !== idBorrar);

  guardarMovimientos(movimientos);
  actualizarPantalla();
});

actualizarPantalla();
