// ============================================================
// LECCIÓN 19 — ASYNC Y AWAIT
// ============================================================

function pausa(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function tarea(nombre, ms) {
  return new Promise(resolve => {
    setTimeout(() => resolve(nombre), ms);
  });
}

async function retoUno() {
  console.log('========== RETO 1: Pausa controlada ==========');

  const inicio = Date.now();

  console.log('uno');
  await pausa(500);
  console.log('dos');
  await pausa(300);
  console.log('tres');

  const transcurrido = Date.now() - inicio;
  console.log(`Tiempo total: ${transcurrido} ms (esperado ≈ 800 ms)\n`);
}

async function retoDos() {
  console.log('========== RETO 2: Paralelo vs secuencial ==========');

  // --- En serie ---
  const inicioSerie = Date.now();
  const r1 = await tarea('A', 500);
  const r2 = await tarea('B', 300);
  const r3 = await tarea('C', 400);
  const tiempoSerie = Date.now() - inicioSerie;
  console.log(`Secuencial: [${r1}, ${r2}, ${r3}] en ${tiempoSerie} ms`);

  // --- En paralelo ---
  const inicioParalelo = Date.now();
  const [p1, p2, p3] = await Promise.all([
    tarea('A', 500),
    tarea('B', 300),
    tarea('C', 400)
  ]);
  const tiempoParalelo = Date.now() - inicioParalelo;
  console.log(`Paralelo:    [${p1}, ${p2}, ${p3}] en ${tiempoParalelo} ms`);

  console.log(`Diferencia aproximada: ${tiempoSerie - tiempoParalelo} ms más rápido en paralelo`);
}

async function main() {
  await retoUno();
  await retoDos();
}

main();
