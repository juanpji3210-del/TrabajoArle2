// ============================================================
// LECCIÓN 15 — PROPIEDADES PRIVADAS, GETTERS Y SETTERS
// ============================================================

console.log('========== RETO 1: Termómetro encapsulado ==========');

class Termometro {
  #temperatura;

  constructor(celsiusInicial = 0) {
    this.celsius = celsiusInicial; // pasa por el setter
  }

  get celsius() {
    return this.#temperatura;
  }

  set celsius(valor) {
    if (typeof valor !== 'number' || valor < -273 || valor > 200) {
      throw new Error('Temperatura fuera de rango (-273 a 200 °C)');
    }
    this.#temperatura = valor;
  }

  get fahrenheit() {
    return this.#temperatura * 9 / 5 + 32;
  }
}

const termo = new Termometro(25);
console.log('Celsius:', termo.celsius);
console.log('Fahrenheit:', termo.fahrenheit);

termo.celsius = 100;
console.log('Tras asignar 100°C → Fahrenheit:', termo.fahrenheit);

try {
  termo.celsius = -300; // fuera de rango
} catch (e) {
  console.log('Error esperado:', e.message);
}

console.log('\n========== RETO 2: Catálogo con validaciones ==========');

class Producto {
  #nombre;
  #precio;

  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  get nombre() {
    return this.#nombre;
  }

  set nombre(valor) {
    if (typeof valor !== 'string' || valor.trim() === '') {
      throw new Error('El nombre no puede estar vacío');
    }
    this.#nombre = valor.trim();
  }

  get precio() {
    return this.#precio;
  }

  set precio(valor) {
    if (typeof valor !== 'number' || valor < 0) {
      throw new Error('El precio debe ser un número >= 0');
    }
    this.#precio = valor;
  }

  get precioConIVA() {
    return this.#precio * 1.19;
  }
}

const p1 = new Producto('Audífonos Bluetooth', 120000);
console.log(`${p1.nombre}: $${p1.precio} (con IVA: $${p1.precioConIVA.toFixed(2)})`);

try {
  const p2 = new Producto('', 50000);
} catch (e) {
  console.log('Error esperado (nombre vacío):', e.message);
}

try {
  p1.precio = -100;
} catch (e) {
  console.log('Error esperado (precio negativo):', e.message);
}
