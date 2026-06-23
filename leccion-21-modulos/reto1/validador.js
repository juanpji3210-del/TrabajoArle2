// ============================================================
// RETO 1 — módulo: validador.js
// ============================================================

export class ErrorValidacion extends Error {
  constructor(campo, mensaje) {
    super(`${campo}: ${mensaje}`);
    this.name = 'ErrorValidacion';
    this.campo = campo;
  }
}

export function validarUsuario(usuario) {
  if (!usuario.nombre || usuario.nombre.trim() === '') {
    throw new ErrorValidacion('nombre', 'no puede estar vacío');
  }
  if (typeof usuario.edad !== 'number' || usuario.edad < 0) {
    throw new ErrorValidacion('edad', 'debe ser un número positivo');
  }
  return true;
}
