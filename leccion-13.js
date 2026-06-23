// ============================================================
// LECCIÓN 13 — CLASES EN JAVASCRIPT
// ============================================================

console.log('========== RETO 1: Clase Rectángulo ==========');

class Rectangulo {
  constructor(ancho, alto) {
    this.ancho = ancho;
    this.alto = alto;
  }

  area() {
    return this.ancho * this.alto;
  }

  perimetro() {
    return 2 * (this.ancho + this.alto);
  }

  esCuadrado() {
    return this.ancho === this.alto;
  }

  static cuadrado(lado) {
    return new Rectangulo(lado, lado);
  }
}

const r1 = new Rectangulo(4, 6);
const r2 = new Rectangulo(5, 5);
const r3 = Rectangulo.cuadrado(7);

[r1, r2, r3].forEach((r, i) => {
  console.log(`Rectángulo ${i + 1}: ${r.ancho}x${r.alto} → área=${r.area()}, perímetro=${r.perimetro()}, ¿cuadrado?=${r.esCuadrado()}`);
});

console.log('\n========== RETO 2: Herencia Vehículo → Auto ==========');

class Vehiculo {
  constructor(marca, modelo, anio) {
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
  }

  descripcion() {
    return `${this.marca} ${this.modelo} (${this.anio})`;
  }
}

class Auto extends Vehiculo {
  constructor(marca, modelo, anio, puertas, electrico) {
    super(marca, modelo, anio);
    this.puertas = puertas;
    this.electrico = electrico;
  }

  descripcion() {
    const tipo = this.electrico ? 'eléctrico' : 'combustión';
    return `${super.descripcion()} — ${this.puertas} puertas, ${tipo}`;
  }
}

const vehiculos = [
  new Vehiculo('Yamaha', 'FZ', 2022),
  new Vehiculo('Suzuki', 'GN125', 2020),
  new Auto('Tesla', 'Model 3', 2023, 4, true),
  new Auto('Toyota', 'Corolla', 2021, 4, false)
];

vehiculos.forEach(v => console.log(v.descripcion()));
