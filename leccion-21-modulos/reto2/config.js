// ============================================================
// RETO 2 — módulo: config.js
// ============================================================

// Tres constantes con nombre
export const URL_API = 'https://api.miapp.com/v1';
export const TIMEOUT = 5000;
export const MAX_RETRIES = 3;

// Objeto por defecto con la configuración completa
const configCompleta = {
  url: URL_API,
  timeout: TIMEOUT,
  maxRetries: MAX_RETRIES,
  entorno: 'produccion'
};

export default configCompleta;
