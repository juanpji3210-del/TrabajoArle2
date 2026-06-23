// ============================================================
// LECCIÓN 20 — PROMISE.ALL, ALLSETTLED, RACE Y ANY
// ============================================================

function cargarUsuario() {
  const ms = 200 + Math.floor(Math.random() * 600);
  return new Promise(resolve =>
    setTimeout(() => resolve({ tipo: 'usuario', ms }), ms)
  );
}

function cargarConfiguracion() {
  const ms = 200 + Math.floor(Math.random() * 600);
  return new Promise(resolve =>
    setTimeout(() => resolve({ tipo: 'configuracion', ms }), ms)
  );
}

function cargarMenu() {
  const ms = 200 + Math.floor(Math.random() * 600);
  return new Promise(resolve =>
    setTimeout(() => resolve({ tipo: 'menu', ms }), ms)
  );
}

async function retoUno() {
  console.log('========== RETO 1: Carga inicial paralela ==========');

  // --- Secuencial ---
  const inicioSec = Date.now();
  const u = await cargarUsuario();
  const c = await cargarConfiguracion();
  const m = await cargarMenu();
  const tiempoSec = Date.now() - inicioSec;
  console.log('Secuencial:', [u, c, m]);
  console.log(`Tiempo secuencial: ${tiempoSec} ms`);

  // --- Paralelo ---
  const inicioPar = Date.now();
  const [u2, c2, m2] = await Promise.all([
    cargarUsuario(),
    cargarConfiguracion(),
    cargarMenu()
  ]);
  const tiempoPar = Date.now() - inicioPar;
  console.log('Paralelo:', [u2, c2, m2]);
  console.log(`Tiempo paralelo: ${tiempoPar} ms`);
  console.log(`(El tiempo paralelo debería acercarse al máximo individual, no a la suma)\n`);
}

function conTimeout(promesa, ms) {
  const timeout = new Promise((_, reject) =>
    setTimeout(() => reject(new Error('Timeout')), ms)
  );
  return Promise.race([promesa, timeout]);
}

function simular(nombre, ms) {
  return new Promise(resolve =>
    setTimeout(() => resolve(`${nombre} resuelta en ${ms}ms`), ms)
  );
}

async function retoDos() {
  console.log('========== RETO 2: Timeout configurable ==========');

  // Caso 1: la promesa (200ms) gana al timeout (500ms)
  try {
    const r1 = await conTimeout(simular('Tarea rápida', 200), 500);
    console.log('Caso 1 (debería ganar la tarea):', r1);
  } catch (e) {
    console.log('Caso 1 falló inesperadamente:', e.message);
  }

  // Caso 2: el timeout (300ms) gana a la promesa (800ms)
  try {
    const r2 = await conTimeout(simular('Tarea lenta', 800), 300);
    console.log('Caso 2 (no debería llegar aquí):', r2);
  } catch (e) {
    console.log('Caso 2 (debería fallar con Timeout):', e.message);
  }
}

async function main() {
  await retoUno();
  await retoDos();
}

main();
