// ============================================================
// LECCIÓN 03 — OBJETOS LITERALES
// ============================================================

console.log('========== RETO 1: Ficha de producto ==========');

const producto = {
  nombre: 'Teclado Mecánico',
  precio: 250000,
  stock: 12,
  categoria: 'Periféricos',

  precioFinal(descuento) {
    return this.precio * (1 - descuento / 100);
  },

  disponible() {
    return this.stock > 0;
  }
};

console.log('Producto:', producto.nombre);
console.log('Precio con 15% de descuento:', producto.precioFinal(15));
console.log('Precio con 0% de descuento:', producto.precioFinal(0));
console.log('¿Disponible?:', producto.disponible());

producto.stock = 0;
console.log('Tras agotar stock, ¿disponible?:', producto.disponible());

console.log('\n========== RETO 2: Actualización inmutable ==========');

const configuracion = {
  tema: 'oscuro',
  idioma: 'es',
  notificaciones: true,
  tamanoFuente: 14
};

// Derivado 1: con una propiedad nueva
const conPropiedadNueva = { ...configuracion, autoguardado: true };

// Derivado 2: con un valor modificado
const conValorModificado = { ...configuracion, tema: 'claro' };

// Derivado 3: quitando una propiedad (spread + desestructuración)
const { notificaciones, ...sinNotificaciones } = configuracion;

console.log('Original:', configuracion);
console.log('Con propiedad nueva:', conPropiedadNueva);
console.log('Con valor modificado:', conValorModificado);
console.log('Sin la propiedad "notificaciones":', sinNotificaciones);
