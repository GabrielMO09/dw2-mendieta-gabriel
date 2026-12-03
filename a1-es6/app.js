// 1. Declaración de variables con const y let
const estudiante = {
    nombre: "Gabriel",
    carrera: "Ingeniería de Sistemas",
    semestre: 7,
    promedio: 85
};

let notaMinima = 51;

// 2. Destructuring de un objeto
const { nombre, carrera, semestre, promedio } = estudiante;

// 3. Arrow function para mostrar información
const mostrarEstudiante = () => {
    return `Estudiante: ${nombre}
Carrera: ${carrera}
Semestre: ${semestre}
Promedio: ${promedio}`;
};

// 4. Arrow function para verificar aprobación
const verificarEstado = (nota) => {
    return nota >= notaMinima ? "Aprobado" : "Reprobado";
};

// 5. Spread operator para unir dos arrays
const materiasActuales = [
    "Programación IV",
    "Desarrollo Web II"
];

const materiasAdicionales = [
    "Base de Datos",
    "Redes"
];

const materias = [...materiasActuales, ...materiasAdicionales];

// 6. Mostrar resultados en consola
console.log("===== INFORMACIÓN ACADÉMICA =====");
console.log(mostrarEstudiante());

console.log(`Estado: ${verificarEstado(promedio)}`);

console.log("===== LISTADO DE MATERIAS =====");
console.log(materias);

console.log(`Total de materias: ${materias.length}`);