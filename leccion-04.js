// ============================================================
// LECCIÓN 04 — ARRAYS DE OBJETOS
// ============================================================

console.log('========== RETO 1: Lista de empleados ==========');

const empleados = [
  { id: 1, nombre: 'Marcela Ríos', area: 'Ventas', salario: 3200000, contacto: { email: 'marcela@empresa.com', telefono: '300-111-2233' } },
  { id: 2, nombre: 'Jorge Salazar', area: 'TI', salario: 4800000, contacto: { email: 'jorge@empresa.com', telefono: '300-222-3344' } },
  { id: 3, nombre: 'Paula Mejía', area: 'RRHH', salario: 3500000, contacto: { email: 'paula@empresa.com', telefono: '300-333-4455' } },
  { id: 4, nombre: 'Andrés Cano', area: 'TI', salario: 5200000, contacto: { email: 'andres@empresa.com', telefono: '300-444-5566' } },
  { id: 5, nombre: 'Lucía Torres', area: 'Marketing', salario: 3100000, contacto: { email: 'lucia@empresa.com', telefono: '300-555-6677' } }
];

console.log('--- Reporte de empleados ---');
for (const emp of empleados) {
  console.log(`${emp.nombre} | ${emp.area} | ${emp.contacto.email}`);
}

console.log('\n========== RETO 2: Estadísticas de pedidos ==========');

const pedidos = [
  { cliente: 'Ana', monto: 120000, items: ['Café', 'Pan'] },
  { cliente: 'Bruno', monto: 85000, items: ['Leche', 'Azúcar', 'Galletas'] },
  { cliente: 'Carla', monto: 230000, items: ['Laptop'] },
  { cliente: 'Diego', monto: 45000, items: ['Mouse'] },
  { cliente: 'Elena', monto: 310000, items: ['Tablet', 'Funda', 'Cargador'] },
  { cliente: 'Fabián', monto: 67000, items: ['Audífonos', 'Cable'] }
];

let montoTotal = 0;
let pedidoMasAlto = pedidos[0];
let totalItems = 0;

for (const p of pedidos) {
  montoTotal += p.monto;
  totalItems += p.items.length;
  if (p.monto > pedidoMasAlto.monto) {
    pedidoMasAlto = p;
  }
}

const promedio = montoTotal / pedidos.length;

console.log('Monto total facturado:', montoTotal);
console.log('Pedido más alto:', `${pedidoMasAlto.cliente} ($${pedidoMasAlto.monto})`);
console.log('Promedio por pedido:', promedio.toFixed(2));
console.log('Cantidad total de items vendidos:', totalItems);
