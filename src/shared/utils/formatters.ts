/**
 * SoccerMatch — Formateadores y Utilidades Generales
 */

/**
 * Formatea un número como moneda CLP ($XX.XXX)
 */
export function formatCLP(amount: number): string {
  if (isNaN(amount)) return '$0';
  return `$${Math.round(amount).toLocaleString('es-CL')}`;
}

/**
 * Formatea un RUT chileno (ej: 12.345.678-9)
 */
export function formatRUT(rut: string): string {
  const clean = rut.replace(/[^0-9kK]/g, '');
  if (clean.length < 2) return clean;
  const body = clean.slice(0, -1);
  const dv = clean.slice(-1).toUpperCase();
  const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formattedBody}-${dv}`;
}

/**
 * Capitaliza la primera letra de un texto
 */
export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}
