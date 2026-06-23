// ============================================================
// LECCIÓN 08 — SOME Y EVERY: VERIFICACIONES
// ============================================================

console.log('========== RETO 1: Validador de contraseñas ==========');

const contrasenas = ['abc12345', 'PASSWORD', 'Segura2024', 'corta1', 'MiClave9Fuerte'];

// every: todas tienen al menos 8 caracteres
const todasLargas = contrasenas.every(p => p.length >= 8);
console.log('¿Todas tienen al menos 8 caracteres?:', todasLargas);

// some: al menos una contiene un número
const algunaConNumero = contrasenas.some(p => /\d/.test(p));
console.log('¿Al menos una contiene un número?:', algunaConNumero);

// Función esFuerte: longitud >= 8, tiene número, tiene mayúscula
function esFuerte(p) {
  return p.length >= 8 && /\d/.test(p) && /[A-Z]/.test(p);
}

const todasFuertes = contrasenas.every(esFuerte);
console.log('¿Todas son fuertes (longitud + número + mayúscula)?:', todasFuertes);
console.log('Detalle por contraseña:');
contrasenas.forEach(p => console.log(`  ${p} → ${esFuerte(p) ? 'fuerte' : 'débil'}`));

console.log('\n========== RETO 2: Inventario crítico ==========');

const productos = [
  { nombre: 'Disco SSD', stock: 8, critico: true },
  { nombre: 'Cable HDMI', stock: 0, critico: false },
  { nombre: 'Fuente de poder', stock: 0, critico: true },
  { nombre: 'Memoria RAM', stock: 15, critico: true },
  { nombre: 'Mouse', stock: 30, critico: false }
];

const algunCriticoSinStock = productos.some(p => p.critico && p.stock === 0);
const todosCriticosBienAbastecidos = productos
  .filter(p => p.critico)
  .every(p => p.stock > 5);
const ningunoNegativo = productos.every(p => p.stock >= 0);

console.log(`¿Algún producto crítico tiene stock 0?: ${algunCriticoSinStock}`);
console.log(`¿Todos los críticos tienen stock > 5?: ${todosCriticosBienAbastecidos}`);
console.log(`¿Ningún producto tiene stock negativo?: ${ningunoNegativo}`);
