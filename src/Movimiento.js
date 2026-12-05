export default class Movimiento {
  #id;
  #concepto;
  #importe;
  #tipo;
  #categoria;
  #fecha;

  constructor({ id, concepto, importe, tipo, categoria, fecha=new Date().toLocaleDateString("es-ES") }) {
    this.#id = id;
    this.#concepto = concepto;
    this.#importe = Number(importe);
    this.#tipo = tipo;
    this.#categoria = categoria;
    this.#fecha=fecha;
  }
  get id() {
    return this.#id;
  }

  get fecha(){
    return this.#fecha;
  }
  get concepto() {
    return this.#concepto;
  }
  get importe() {
    return this.#importe;
  }
  get tipo() {
    return this.#tipo;
  }
  get categoria() {
    return this.#categoria;
  }
  get importeConSigno() {
    return this.#tipo==="ingreso"? this.#importe : -this.#importe;
  }
  aObjetoPlano(){
    return {
      id: this.#id,
      concepto: this.#concepto,
      importe: this.#importe,
      categoria: this.#categoria,
      fecha: this.#fecha,
    };
  }
}
