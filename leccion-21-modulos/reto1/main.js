// ============================================================
// RETO 1 — módulo orquestador: main.js
// ============================================================

import { validarUsuario, ErrorValidacion } from './validador.js';
import { aplicarIVA, formatear } from './precios.js';

console.log('========== RETO 1: Refactor a módulos ==========');

const usuarios = [
  { nombre: 'Ana', edad: 28 },
  { nombre: '', edad: 30 },     // dispara error de validación
  { nombre: 'Bruno', edad: -5 } // dispara error de validación
];

for (const u of usuarios) {
  try {
    validarUsuario(u);
    console.log(`✅ Usuario válido: ${u.nombre}, ${u.edad} años`);
  } catch (e) {
    if (e instanceof ErrorValidacion) {
      console.log(`❌ Validación fallida en '${e.campo}': ${e.message}`);
    }
  }
}

const precioBase = 150000;
console.log(`Precio base: ${formatear(precioBase)}`);
console.log(`Precio con IVA: ${formatear(aplicarIVA(precioBase))}`);
