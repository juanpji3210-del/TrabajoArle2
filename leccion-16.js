// ============================================================
// LECCIÓN 16 — EXCEPCIONES Y MANEJO DE ERRORES
// ============================================================

console.log('========== RETO 1: Calculadora segura ==========');

function dividir(a, b) {
  if (b === 0) {
    throw new Error('No se puede dividir entre cero');
  }
  return a / b;
}

const pares = [
  [10, 2],
  [9, 3],
  [5, 0],   // dispara error
  [20, 4],
  [8, 0]    // dispara error
];

for (const [a, b] of pares) {
  try {
    const resultado = dividir(a, b);
    console.log(`${a} / ${b} = ${resultado}`);
  } catch (error) {
    console.log(`${a} / ${b} → Error: ${error.message}`);
  }
}

console.log('\n========== RETO 2: Errores tipados ==========');

class ErrorRed extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = 'ErrorRed';
  }
}

class ErrorAutenticacion extends Error {
  constructor(mensaje) {
    super(mensaje);
    this.name = 'ErrorAutenticacion';
  }
}

function simularPeticion(tipo) {
  if (tipo === 'red') {
    throw new ErrorRed('No se pudo conectar al servidor');
  }
  if (tipo === 'auth') {
    throw new ErrorAutenticacion('Token expirado o inválido');
  }
  return 'Petición exitosa';
}

const tipos = ['red', 'auth', 'ok'];

for (const tipo of tipos) {
  try {
    const resultado = simularPeticion(tipo);
    console.log(`[${tipo}] ✅ ${resultado}`);
  } catch (error) {
    if (error instanceof ErrorRed) {
      console.log(`[${tipo}] 🌐 Problema de conexión: ${error.message}`);
    } else if (error instanceof ErrorAutenticacion) {
      console.log(`[${tipo}] 🔒 Problema de autenticación: ${error.message}`);
    } else {
      console.log(`[${tipo}] ⚠ Error inesperado: ${error.message}`);
    }
  }
}
