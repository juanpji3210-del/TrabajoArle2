// ============================================================
// LECCIÓN 05 — forEach, find Y findIndex
// ============================================================

console.log('========== RETO 1: Listado de tareas ==========');

const tareas = [
  { id: 1, titulo: 'Diseñar wireframe', prioridad: 'alta', completada: true },
  { id: 2, titulo: 'Configurar base de datos', prioridad: 'alta', completada: false },
  { id: 3, titulo: 'Escribir documentación', prioridad: 'baja', completada: false },
  { id: 4, titulo: 'Revisar pull requests', prioridad: 'media', completada: true },
  { id: 5, titulo: 'Desplegar a producción', prioridad: 'alta', completada: false },
  { id: 6, titulo: 'Actualizar dependencias', prioridad: 'media', completada: false }
];

tareas.forEach((tarea, idx) => {
  const estado = tarea.completada ? '✔' : '✘';
  console.log(`${idx + 1}. [${estado}] (${tarea.prioridad}) ${tarea.titulo}`);
});

const primeraUrgente = tareas.find(t => t.prioridad === 'alta' && !t.completada);
console.log('\nPrimera tarea de prioridad alta sin completar:', primeraUrgente);

console.log('\n========== RETO 2: Marcar como leído ==========');

const mensajes = [
  { id: 1, texto: 'Bienvenido a la plataforma', leido: true },
  { id: 2, texto: 'Tu pedido fue confirmado', leido: false },
  { id: 3, texto: 'Tienes un nuevo mensaje', leido: false },
  { id: 4, texto: 'Recordatorio de pago', leido: false },
  { id: 5, texto: 'Promoción especial para ti', leido: true }
];

const idxMensaje = mensajes.findIndex(m => m.id === 3);

console.log('Antes:', mensajes[idxMensaje]);

if (idxMensaje !== -1) {
  mensajes[idxMensaje].leido = true;
}

console.log('Después:', mensajes[idxMensaje]);
