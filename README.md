# M5AE1 - ABP1: Sistema de Consultorio Médico (JavaScript ES6)

Este proyecto implementa un sistema básico de gestión de pacientes para un consultorio médico usando **JavaScript ES6** con enfoque **POO (Programación Orientada a Objetos)**.  
Permite registrar pacientes, listarlos y buscarlos por nombre desde la consola, manteniendo la integridad y encapsulación de los datos.

---

## 📂 Estructura de carpetas

```
/M5AE1-ABP1
│── package.json          # Configuración de Node.js (type: module, scripts)
│── package-lock.json
│── .gitignore
│── app.js                # Punto de entrada
│
├── /models               # Clases del dominio
│   ├── paciente.js       # Clase Paciente (validaciones + getters/setters)
│   └── consultorio.js    # Clase Consultorio (colección de pacientes)
│
├── /utils                # Funciones auxiliares
│   ├── rut.js            # Validación y formateo de RUT chileno
│   └── strings.js        # Normalización de texto
│
└── /node_modules         # Dependencias (nodemon)
```

---

## ⚙️ Requisitos

- Node.js v14 o superior (**recomendado v20+**)
- npm o yarn
- **nodemon** (ya instalado como devDependency)

---

## 🚀 Instalación y uso

1. Clonar el repositorio o copiar los archivos en tu máquina.
2. Abrir la carpeta del proyecto en tu editor (VS Code recomendado).
3. Ejecutar en modo desarrollo con **nodemon**:
   ```bash
   npm run dev
   ```
   Esto reiniciará automáticamente el script cada vez que guardes cambios.

---

## 🧩 Funcionalidades actuales

- **Paciente**  
  - Validación de nombre, edad y RUT (formato + dígito verificador).
  - Encapsulamiento con campos privados (`#`).
  - Getters y setters para acceso controlado.
  - Método `toString()` para impresión legible.
  - Método `toJSON()` para serialización.

- **Consultorio**  
  - Nombre normalizado y validado.
  - Gestión interna de una colección de `Paciente`.
  - Agregar pacientes (acepta instancia o objeto “plain”).
  - Listar pacientes (ordenados por nombre).
  - Buscar por nombre (parcial y sin distinción de mayúsculas).
  - Encapsulamiento de la lista interna.

---

## 📜 Ejemplo de uso

```js
import Paciente from './models/paciente.js';
import Consultorio from './models/consultorio.js';

const p1 = new Paciente({ nombre: 'Ana Pérez', edad: 30, rut: '12345678-5', diagnostico: 'Gripe' });
const p2 = new Paciente({ nombre: 'Carlos Núñez', edad: 41, rut: '11111111-1' });

const consultorio = new Consultorio('Consultorio Central', [p1]);
consultorio.agregarPaciente(p2);

consultorio.listarPacientes();
consultorio.buscarPacientePorNombre('ana');
```

Salida en consola:
```
[Consultorio Central] Lista de pacientes (2):
1. Paciente(Ana Pérez, 30 años, RUT 12345678-5, Dx: Gripe)
2. Paciente(Carlos Núñez, 41 años, RUT 11111111-1, Dx: (sin diagnóstico))

[Consultorio Central] Coincidencias para "ana" (1):
1. Paciente(Ana Pérez, 30 años, RUT 12345678-5, Dx: Gripe)
```

---

## 🛠 Mejoras propuestas para una siguiente versión

- **Actualizar diagnóstico por RUT** (`actualizarDiagnostico(rut, nuevoDx)`).
- **Eliminar paciente por RUT** con confirmación y retorno del eliminado.
- **Evitar duplicados** al agregar pacientes (validar RUT único).
- **Persistencia** en archivo JSON o base de datos.
- **Interfaz de usuario** (CLI o web) para interactuar sin modificar código.
- **Internacionalización** de mensajes y soporte multi-idioma.

---

## 📄 Licencia
Uso libre para fines educativos.
