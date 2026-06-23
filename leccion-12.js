// ============================================================
// LECCIÓN 12 — FUNCIONES PURAS Y CALLBACKS
// ============================================================

console.log('========== RETO 1: Refactor a puro ==========');

// Versión impura original (solo referencia, no se ejecuta):
// let total = 0;
// function agregar(precio, cantidad) {
//   total += precio * cantidad;
//   return total;
// }

// Versión PURA: recibe el acumulador, devuelve el nuevo total sin mutar nada externo
function agregarPuro(acumulador, precio, cantidad) {
  return acumulador + precio * cantidad;
}

let totalCompra = 0;
totalCompra = agregarPuro(totalCompra, 15000, 2); // Café x2
totalCompra = agregarPuro(totalCompra, 4500, 3);  // Pan x3
totalCompra = agregarPuro(totalCompra, 6800, 1);  // Leche x1

console.log('Total tras 3 items (función pura):', totalCompra);

console.log('\n========== RETO 2: Función de orden superior ==========');

function crearValidador(min, max) {
  return numero => numero >= min && numero <= max;
}

const esNotaValida = crearValidador(0, 100);
const esEdadAdulta = crearValidador(18, 120);

console.log('esNotaValida(85):', esNotaValida(85));
console.log('esNotaValida(-5):', esNotaValida(-5));
console.log('esNotaValida(105):', esNotaValida(105));
console.log('esEdadAdulta(17):', esEdadAdulta(17));
console.log('esEdadAdulta(18):', esEdadAdulta(18));
console.log('esEdadAdulta(45):', esEdadAdulta(45));
console.log('esEdadAdulta(130):', esEdadAdulta(130));
