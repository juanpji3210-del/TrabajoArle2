// ============================================================
// LECCIÓN 01 — ARRAYS: LISTAS ORDENADAS
// ============================================================

console.log('========== RETO 1: Inventario de tienda ==========');

const inventario = ['Arroz', 'Aceite', 'Frijol', 'Pasta', 'Atún', 'Galletas'];

// (a) Total de productos usando length
console.log('Total de productos:', inventario.length);

// (b) Primer y último producto sin usar números mágicos
console.log('Primer producto:', inventario[0]);
console.log('Último producto:', inventario[inventario.length - 1]);

// (c) Enumerar todos los productos con su posición usando for...of y contador externo
console.log('--- Listado completo ---');
let contador = 0;
for (const producto of inventario) {
  contador++;
  console.log(`${contador}. ${producto}`);
}

console.log('\n========== RETO 2: Copia segura ==========');

const original = [10, 20, 30, 40, 50];

// Copia independiente con spread
const copia = [...original];
copia[0] = 999;
copia[1] = 888;

console.log('Original (no cambió):', original);
console.log('Copia (modificada):', copia);

// Referencia: modificarla SÍ afecta al original
let referencia = original;
referencia[0] = 111;
console.log('Original tras modificar referencia:', original);
console.log('Referencia:', referencia);
console.log('¿Son el mismo array en memoria?:', original === referencia);
