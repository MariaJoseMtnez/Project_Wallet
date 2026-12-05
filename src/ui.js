const ulMovimientos = document.querySelector("#lista-movimientos");

function pintarMovimientos(lista) {
  ulMovimientos.innerHTML = "";
  lista.forEach((element) => {
    const nuevoLi = document.createElement("li");
    nuevoLi.dataset.id = element.id;
    nuevoLi.classList.add(element.tipo);
    const span = document.createElement("span");
    span.textContent = `${element.concepto} [${element.categoria}] (${element.fecha}) | ${element.importeConSigno.toFixed(2)} €`;
    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("btn-borrar");
    boton.textContent = "Eliminar";
    nuevoLi.append(span, boton);
    ulMovimientos.appendChild(nuevoLi);
  });
}

function pintarResumen(movimientos) {
  const totalIngresos = movimientos
    .filter((e) => e.tipo === "ingreso")
    .reduce((acc, element) => acc + element.importe, 0);
  const totalGastos = movimientos
    .filter((e) => e.tipo !== "ingreso")
    .reduce((acc, elemento) => acc + elemento.importe, 0);
  const strongIngresos = document.querySelector("#total-ingresos");
  strongIngresos.textContent = `${totalIngresos.toFixed(2)} €`;
  const strongGastos = document.querySelector("#total-gastos");
  strongGastos.textContent = `${totalGastos.toFixed(2)} €`;
  const totalBalance = movimientos.reduce(
    (acc, elemento) => acc + elemento.importeConSigno,
    0,
  );
  const strongBalance = document.querySelector("#balance-total");
  strongBalance.textContent = `${totalBalance.toFixed(2)} €`;
}

export {pintarMovimientos, pintarResumen}