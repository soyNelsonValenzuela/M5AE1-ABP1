import Paciente from './paciente.js';
import { normalizarCadena } from '../utils/strings.js';

class Consultorio {
  #nombre;
  #pacientes;

  constructor(nombre, pacientes = []) {
    const n = normalizarCadena(nombre);
    if (!n) throw new Error('El nombre del consultorio es obligatorio.');
    this.#nombre = n;
    this.#pacientes = [];

    if (!Array.isArray(pacientes)) {
      throw new Error('La lista de pacientes debe ser un arreglo.');
    }
    for (const p of pacientes) {
      this.agregarPaciente(p)
    };
  }

  get nombre() { return this.#nombre; }
  get cantidadPacientes() { return this.#pacientes.length; }
  get pacientes() { return [...this.#pacientes]; }

  agregarPaciente(p) {
    let instancia;
    if (p instanceof Paciente) instancia = p;
    else if (p && typeof p === 'object') instancia = new Paciente(p);
    else throw new Error('El paciente debe ser instancia de Paciente u objeto válido.');
    this.#pacientes.push(instancia);
    return instancia;
  }

  listarPacientes() {
    if (this.#pacientes.length === 0) {
      console.log(`[${this.#nombre}] No hay pacientes registrados.`);
      return [];
    }
    const ordenados = [...this.#pacientes].sort((a, b) =>
      a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' })
    );
    console.log(`\n[${this.#nombre}] Lista de pacientes (${ordenados.length}):`);
    ordenados.forEach((p, i) => console.log(`${i + 1}. ${p.toString()}`));
    return ordenados;
  }

  buscarPacientePorNombre(termino) {
    const q = normalizarCadena(termino).toLowerCase();
    if (!q) throw new Error('Ingresa un nombre para buscar.');
    const hits = this.#pacientes.filter((p) => p.nombre.toLowerCase().includes(q));
    if (hits.length === 0) {
      console.log(`[${this.#nombre}] Sin coincidencias para: "${termino}"`);
    } else {
      console.log(`\n[${this.#nombre}] Coincidencias para "${termino}" (${hits.length}):`);
      hits.forEach((p, i) => console.log(`${i + 1}. ${p.toString()}`));
    }
    return hits;
  }

  toString() { return `${this.#nombre}, ${this.cantidadPacientes} pacientes`; }

  toJSON() {
    return { nombre: this.#nombre, pacientes: this.#pacientes.map((p) => p.toJSON()) };
  }
}

export default Consultorio;