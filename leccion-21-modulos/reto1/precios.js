// ============================================================
// RETO 1 — módulo: precios.js
// ============================================================

export const IVA = 0.19;

export function aplicarIVA(monto) {
  return monto * (1 + IVA);
}

export function formatear(monto) {
  return `$${monto.toLocaleString('es-CO', { maximumFractionDigits: 2 })}`;
}
