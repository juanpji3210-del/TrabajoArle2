// ============================================================
// LECCIÓN 09 — REDUCE: ACUMULAR EN UN VALOR
// ============================================================

console.log('========== RETO 1: Carrito de compras ==========');

const carrito = [
  { nombre: 'Café', precio: 15000, cantidad: 2 },
  { nombre: 'Pan', precio: 4500, cantidad: 3 },
  { nombre: 'Café', precio: 15000, cantidad: 1 },
  { nombre: 'Leche', precio: 6800, cantidad: 2 },
  { nombre: 'Pan', precio: 4500, cantidad: 1 }
];

// (a) Total a pagar
const totalAPagar = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
console.log('Total a pagar:', totalAPagar);

// (b) Cantidad total de items
const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
console.log('Cantidad total de items:', totalItems);

// (c) Cantidad de productos por nombre
const porNombre = carrito.reduce((acc, item) => {
  acc[item.nombre] = (acc[item.nombre] || 0) + item.cantidad;
  return acc;
}, {});
console.log('Cantidad por nombre:', porNombre);

console.log('\n========== RETO 2: Agrupar votos ==========');

const votos = [
  { candidato: 'A' }, { candidato: 'B' }, { candidato: 'A' }, { candidato: 'C' },
  { candidato: 'B' }, { candidato: 'A' }, { candidato: 'A' }, { candidato: 'C' },
  { candidato: 'B' }, { candidato: 'A' }, { candidato: 'B' }, { candidato: 'A' }
];

const conteo = votos.reduce((acc, v) => {
  acc[v.candidato] = (acc[v.candidato] || 0) + 1;
  return acc;
}, {});

console.log('Conteo de votos:', conteo);

const [ganador, votosGanador] = Object.entries(conteo)
  .reduce((max, actual) => (actual[1] > max[1] ? actual : max));

console.log(`Ganador: Candidato ${ganador} con ${votosGanador} votos`);
