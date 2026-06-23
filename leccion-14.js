// ============================================================
// LECCIÓN 14 — ATRIBUTOS, MÉTODOS E INSTANCIAS
// ============================================================

console.log('========== RETO 1: Clase Estudiante con contador ==========');

class Estudiante {
  static cantidadCreados = 0;

  constructor(nombre, curso) {
    this.nombre = nombre;
    this.curso = curso;
    this.notas = [];
    Estudiante.cantidadCreados++;
  }

  agregarNota(n) {
    this.notas.push(n);
  }

  promedio() {
    if (this.notas.length === 0) return 0;
    return this.notas.reduce((acc, n) => acc + n, 0) / this.notas.length;
  }
}

const e1 = new Estudiante('Sara', 'Matemáticas');
const e2 = new Estudiante('Tomás', 'Física');
const e3 = new Estudiante('Valeria', 'Química');
const e4 = new Estudiante('Mateo', 'Historia');

e1.agregarNota(90); e1.agregarNota(85); e1.agregarNota(78);
e2.agregarNota(60); e2.agregarNota(70);
e3.agregarNota(95); e3.agregarNota(92); e3.agregarNota(88); e3.agregarNota(91);
e4.agregarNota(55); e4.agregarNota(64);

[e1, e2, e3, e4].forEach(e =>
  console.log(`${e.nombre} (${e.curso}): promedio = ${e.promedio().toFixed(2)}`)
);
console.log('Cantidad total de estudiantes creados:', Estudiante.cantidadCreados);

console.log('\n========== RETO 2: Sistema de Sensores ==========');

class Sensor {
  constructor(id, tipo) {
    this.id = id;
    this.tipo = tipo;
    this.lecturas = [];
  }

  registrar(valor) {
    this.lecturas.push(valor);
  }

  ultima() {
    return this.lecturas[this.lecturas.length - 1];
  }

  static crearLote(n, tipo) {
    const lote = [];
    for (let i = 1; i <= n; i++) {
      lote.push(new Sensor(`${tipo.toUpperCase()}-${String(i).padStart(3, '0')}`, tipo));
    }
    return lote;
  }
}

const sensoresTemp = Sensor.crearLote(3, 'temp');

const lecturasSimuladas = [
  [21.5, 22.0, 21.8, 23.1],
  [19.0, 19.5, 20.2, 19.8],
  [25.3, 26.0, 24.9, 25.5]
];

sensoresTemp.forEach((sensor, i) => {
  lecturasSimuladas[i].forEach(valor => sensor.registrar(valor));
});

console.log('--- Resumen de sensores de temperatura ---');
sensoresTemp.forEach(sensor => {
  console.log(`${sensor.id}: lecturas=[${sensor.lecturas.join(', ')}] | última=${sensor.ultima()}`);
});
