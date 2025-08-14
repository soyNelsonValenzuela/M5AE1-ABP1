import Paciente from './models/paciente.js';
import Consultorio from './models/consultorio.js';

try {
  const p1 = new Paciente({ nombre: 'Ana Pérez', edad: 30, rut: '12345678-5', diagnostico: 'Gripe' });
  const p2 = new Paciente({ nombre: 'Carlos Núñez', edad: 41, rut: '11111111-1' });
  const p3 = new Paciente({ nombre: 'Anabella Soto', edad: 22, rut: '22222222-2', diagnostico: '' });

  const c = new Consultorio('Central', [p1,p2]);
  c.agregarPaciente(p3);

  c.listarPacientes();
  c.buscarPacientePorNombre('ana');

  console.log(`Cantidad de pacientes: ${c.cantidadPacientes}`);
  console.log('\nResumen:', c.toString());
  console.log('\nDatos del consultorio en formato JSON:', c.toJSON());
} catch (err) {
  console.error('Error:', err.message);
}