// ============================================================
// LECCIÓN 07 — MAP: TRANSFORMAR CADA ELEMENTO
// ============================================================

console.log('========== RETO 1: Convertir temperaturas ==========');

const celsius = [0, 10, 15, 20, 25, 30, 35, 37, 40, 100];

const fahrenheit = celsius.map(c => c * 9 / 5 + 32);

const objetos = celsius.map(c => ({
  celsius: c,
  fahrenheit: c * 9 / 5 + 32
}));

console.log('Celsius:', celsius);
console.log('Fahrenheit:', fahrenheit);
console.log('Objetos:', objetos);

console.log('\n========== RETO 2: Reformatear datos ==========');

const usuarios = [
  { firstName: 'Laura', lastName: 'Pérez', birthYear: 1998 },
  { firstName: 'Mateo', lastName: 'Gómez', birthYear: 2010 },
  { firstName: 'Valeria', lastName: 'Suárez', birthYear: 1985 },
  { firstName: 'Tomás', lastName: 'Restrepo', birthYear: 2006 },
  { firstName: 'Camila', lastName: 'Ortiz', birthYear: 2002 }
];

const anioActual = new Date().getFullYear();

const reformateados = usuarios.map(u => ({
  nombre: `${u.firstName} ${u.lastName}`,
  edad: anioActual - u.birthYear,
  mayorDeEdad: (anioActual - u.birthYear) >= 18
}));

console.log('Reformateados:', reformateados);
console.log('Original sin alterar:', usuarios);
