// ============================================================
// LECCIÓN 06 — FILTER: FILTRAR ELEMENTOS
// ============================================================

console.log('========== RETO 1: Estudiantes aprobados ==========');

const estudiantes = [
  { nombre: 'Ana', nota: 85, asistencia: 92 },
  { nombre: 'Bruno', nota: 55, asistencia: 88 },
  { nombre: 'Carla', nota: 70, asistencia: 75 },
  { nombre: 'Diego', nota: 90, asistencia: 95 },
  { nombre: 'Elena', nota: 62, asistencia: 81 },
  { nombre: 'Fabián', nota: 78, asistencia: 60 },
  { nombre: 'Gloria', nota: 95, asistencia: 99 },
  { nombre: 'Hugo', nota: 40, asistencia: 50 },
  { nombre: 'Iris', nota: 68, asistencia: 85 },
  { nombre: 'Julián', nota: 73, asistencia: 90 }
];

const aprobados = estudiantes.filter(e => e.nota >= 60 && e.asistencia >= 80);

console.log(`Cantidad de aprobados: ${aprobados.length}`);
console.log('Nombres:', aprobados.map(e => e.nombre));

console.log('\n========== RETO 2: Limpieza de datos ==========');

const datos = [1, null, 'Ana', 0, '', 25, undefined, 'Bruno', NaN, 42];

// (a) Solo strings no vacíos
const soloStrings = datos.filter(d => typeof d === 'string' && d !== '');
console.log('Strings no vacíos:', soloStrings);

// (b) Solo números válidos (no NaN)
const soloNumeros = datos.filter(d => typeof d === 'number' && !Number.isNaN(d));
console.log('Números válidos:', soloNumeros);

// (c) Sin ningún valor falsy
const sinFalsy = datos.filter(Boolean);
console.log('Sin valores falsy:', sinFalsy);
