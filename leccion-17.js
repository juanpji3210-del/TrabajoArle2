// ============================================================
// LECCIÓN 17 — RECURSIVIDAD
// ============================================================

console.log('========== RETO 1: Conteo regresivo ==========');

function contarHasta(n) {
  if (n < 0) return; // caso base
  console.log(n);
  contarHasta(n - 1);
}

console.log('contarHasta(5):');
contarHasta(5);

function contarRango(desde, hasta) {
  console.log(desde);
  if (desde === hasta) return; // caso base
  if (desde < hasta) {
    contarRango(desde + 1, hasta);
  } else {
    contarRango(desde - 1, hasta);
  }
}

console.log('\ncontarRango(2, 7) [ascendente]:');
contarRango(2, 7);

console.log('\ncontarRango(7, 2) [descendente]:');
contarRango(7, 2);

console.log('\n========== RETO 2: Aplanar arrays ==========');

function aplanar(arr) {
  let resultado = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      resultado = resultado.concat(aplanar(item)); // llamada recursiva
    } else {
      resultado.push(item);
    }
  }
  return resultado;
}

const caso1 = [1, [2, [3, [4]]]];
const caso2 = [1, 2, [3, 4], [5, [6, 7], 8]];
const caso3 = [[[[9]]], 10, [11, [12, [13, [14, 15]]]]];

console.log('Caso 1:', caso1, '→', aplanar(caso1));
console.log('Caso 2:', caso2, '→', aplanar(caso2));
console.log('Caso 3:', caso3, '→', aplanar(caso3));
