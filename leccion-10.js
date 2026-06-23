// ============================================================
// LECCIÓN 10 — ENCADENAMIENTO FUNCIONAL
// ============================================================

console.log('========== RETO 1: Top 3 empleados ==========');

const empleados = [
  { nombre: 'Marcela', area: 'TI', salario: 4800000 },
  { nombre: 'Jorge', area: 'Ventas', salario: 3200000 },
  { nombre: 'Andrés', area: 'TI', salario: 6100000 },
  { nombre: 'Paula', area: 'RRHH', salario: 3500000 },
  { nombre: 'Lucía', area: 'TI', salario: 5200000 },
  { nombre: 'Fabián', area: 'TI', salario: 4300000 },
  { nombre: 'Gloria', area: 'Marketing', salario: 3100000 },
  { nombre: 'Hugo', area: 'TI', salario: 7000000 }
];

const top3TI = empleados
  .filter(e => e.area === 'TI')
  .sort((a, b) => b.salario - a.salario)
  .slice(0, 3)
  .map(e => `${e.nombre} — $${e.salario}`);

console.log('Top 3 empleados de TI por salario:');
top3TI.forEach(s => console.log(' ', s));

console.log('\n========== RETO 2: Ranking de cursos ==========');

const cursos = [
  { titulo: 'JS desde cero', categoria: 'Programación', estudiantes: 1200, valoracion: 4.7 },
  { titulo: 'Diseño UX', categoria: 'Diseño', estudiantes: 800, valoracion: 4.2 },
  { titulo: 'Python avanzado', categoria: 'Programación', estudiantes: 950, valoracion: 4.9 },
  { titulo: 'Marketing digital', categoria: 'Negocios', estudiantes: 600, valoracion: 3.8 },
  { titulo: 'Figma pro', categoria: 'Diseño', estudiantes: 700, valoracion: 4.5 },
  { titulo: 'Finanzas personales', categoria: 'Negocios', estudiantes: 500, valoracion: 4.1 },
  { titulo: 'React moderno', categoria: 'Programación', estudiantes: 1100, valoracion: 4.8 },
  { titulo: 'Ilustración digital', categoria: 'Diseño', estudiantes: 400, valoracion: 4.6 },
  { titulo: 'Ventas B2B', categoria: 'Negocios', estudiantes: 300, valoracion: 3.5 },
  { titulo: 'Node.js práctico', categoria: 'Programación', estudiantes: 980, valoracion: 4.4 }
];

const rankingCategorias = Object.entries(
  cursos
    .filter(c => c.valoracion >= 4)
    .reduce((acc, c) => {
      acc[c.categoria] = (acc[c.categoria] || 0) + c.estudiantes;
      return acc;
    }, {})
)
  .map(([categoria, total]) => ({ categoria, total }))
  .sort((a, b) => b.total - a.total)
  .slice(0, 3);

console.log('Top 3 categorías (cursos con valoración >= 4) por estudiantes:');
rankingCategorias.forEach(r => console.log(`  ${r.categoria.padEnd(15)} ${r.total} estudiantes`));
