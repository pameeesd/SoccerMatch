/**
 * SoccerMatch — Utilidades de Validación
 */

export function isValidEmail(email: string): boolean {
  if (!email) return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  if (!phone) return false;
  const clean = phone.replace(/[^0-9+]/g, '');
  return clean.length >= 8;
}

export function isMinLength(value: string, min: number): boolean {
  return (value || '').length >= min;
}
