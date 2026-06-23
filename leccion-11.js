// ============================================================
// LECCIÓN 11 — DESESTRUCTURACIÓN, SPREAD Y REST
// ============================================================

console.log('========== RETO 1: Función con desestructuración ==========');

function mostrarUsuario({ nombre, edad, email, rol = 'usuario' }) {
  console.log(`Nombre: ${nombre} | Edad: ${edad} | Email: ${email} | Rol: ${rol}`);
}

mostrarUsuario({ nombre: 'Ana', edad: 28, email: 'ana@x.com', rol: 'admin' });
mostrarUsuario({ nombre: 'Bruno', edad: 34, email: 'bruno@x.com' }); // sin rol → usa default

console.log('\n========== RETO 2: Eliminar propiedad inmutablemente ==========');

const producto = {
  id: 'P010',
  nombre: 'Monitor 27"',
  precio: 980000,
  interno: 'COSTO_PROVEEDOR_650000' // no debe exportarse
};

// Quitar "interno" usando rest
const { interno, ...productoPublico } = producto;
console.log('Producto original:', producto);
console.log('Producto sin campo interno:', productoPublico);

// Fusionar dos productos parciales en uno completo con spread
const datosBase = { id: 'P011', nombre: 'Teclado RGB' };
const datosComerciales = { precio: 145000, categoria: 'Periféricos' };

const productoCompleto = { ...datosBase, ...datosComerciales };
console.log('Producto fusionado:', productoCompleto);
