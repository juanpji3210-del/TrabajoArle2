// ============================================================
// LECCIÓN 18 — PROMESAS MODERNAS
// ============================================================

console.log('========== RETO 1: Cargador con retraso ==========');

function cargarDato(nombre, ms) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(`Dato ${nombre} listo`);
    }, ms);
  });
}

// Encadenadas para garantizar orden secuencial
cargarDato('A', 300)
  .then(resultadoA => {
    console.log(resultadoA);
    return cargarDato('B', 500);
  })
  .then(resultadoB => {
    console.log(resultadoB);
    return cargarDato('C', 200);
  })
  .then(resultadoC => {
    console.log(resultadoC);
    console.log('--- Reto 1 finalizado ---\n');
    ejecutarReto2();
  });

// ============================================================
// RETO 2: Validador async
// ============================================================

function validarLogin(usuario, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (usuario === 'admin' && password === '1234') {
        resolve('OK');
      } else {
        reject(new Error('Credenciales inválidas'));
      }
    }, 200);
  });
}

function ejecutarReto2() {
  console.log('========== RETO 2: Validador async ==========');

  const combinaciones = [
    { usuario: 'admin', password: '1234' },   // válida
    { usuario: 'admin', password: 'wrong' },  // inválida
    { usuario: 'root', password: '1234' }     // inválida
  ];

  let pendientes = combinaciones.length;

  combinaciones.forEach(({ usuario, password }) => {
    validarLogin(usuario, password)
      .then(resultado => {
        console.log(`Login (${usuario}/${password}) → ✅ ${resultado}`);
      })
      .catch(error => {
        console.log(`Login (${usuario}/${password}) → ❌ ${error.message}`);
      })
      .finally(() => {
        pendientes--;
      });
  });
}
