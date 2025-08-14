import { normalizarCadena } from '../utils/strings.js';
import { rutValido, formatearRut } from '../utils/rut.js';

const esEnteroNoNegativo = (n) => Number.isInteger(n) && n >= 0 && n <= 130;

class Paciente {
  #nombre;
  #edad;
  #rut;
  #diagnostico;

  constructor({ nombre, edad, rut, diagnostico = '' } = {}) {
    this.nombre = nombre;
    this.edad = edad;    
    this.rut = rut;      
    this.diagnostico = diagnostico;
  }

  get nombre() { return this.#nombre; }
  get edad() { return this.#edad; }
  get rut() { return this.#rut; }
  get diagnostico() { return this.#diagnostico; }

  set nombre(v) {
    const nv = normalizarCadena(v);
    if (!nv) throw new Error('Nombre es obligatorio.');
    this.#nombre = nv;
  }

  set edad(v) {
    const n = Number(v);
    if (!Number.isFinite(n) || !esEnteroNoNegativo(n)) {
      throw new Error('Edad debe ser un entero entre 0 y 130.');
    }
    this.#edad = n;
  }

  set rut(v) {
    if (!rutValido(v)) {
      throw new Error('RUT inválido. Usa un DV correcto (ej: 12345678-5).');
    }
    this.#rut = formatearRut(v);
  }

  set diagnostico(v) {
    const s = v == null ? '' : String(v);
    this.#diagnostico = s.trim();
  }

  toString() {
    const dx = this.#diagnostico || '(sin diagnóstico)';
    return `Paciente(${this.#nombre}, ${this.#edad} años, RUT ${this.#rut}, Dx: ${dx})`;
  }

  toJSON() {
    return {
      nombre: this.#nombre,
      edad: this.#edad,
      rut: this.#rut,
      diagnostico: this.#diagnostico,
    };
  }
}

export default Paciente;