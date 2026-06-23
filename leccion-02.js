// ============================================================
// LECCIÓN 02 — MÉTODOS MUTADORES Y NO MUTADORES
// ============================================================

console.log('========== RETO 1: Pila de navegación ==========');

const historial = [];

function visitar(url) {
  historial.push(url);
  console.log(`Visitaste: ${url} → historial:`, historial);
}

function botonAtras() {
  if (historial.length <= 1) {
    console.log('No hay páginas anteriores.');
    return;
  }
  const salida = historial.pop();
  console.log(`Saliste de: ${salida} → ahora estás en: ${historial[historial.length - 1]} → historial:`, historial);
}

visitar('inicio.com');
visitar('inicio.com/productos');
visitar('inicio.com/productos/laptop');
visitar('inicio.com/carrito');

botonAtras();
botonAtras();

console.log('\n========== RETO 2: Ordenar sin mutar ==========');

const calificaciones = [78, 92, 45, 88, 67, 95, 71, 83];

// (a) Notas ordenadas de mayor a menor (sin mutar)
const ordenadasDesc = [...calificaciones].sort((a, b) => b - a);
console.log('Ordenadas de mayor a menor:', ordenadasDesc);

// (b) Las tres notas más altas
const top3 = ordenadasDesc.slice(0, 3);
console.log('Top 3 notas más altas:', top3);

// (c) String con las notas separadas por " | "
const comoTexto = calificaciones.join(' | ');
console.log('Notas como texto:', comoTexto);

// Verificar que el original no cambió
console.log('Lista original (intacta):', calificaciones);
