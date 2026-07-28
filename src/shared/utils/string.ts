/**
 * SoccerMatch — Utilidades de String
 */

export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function isEmpty(value?: string | null): boolean {
  return !value || !value.trim();
}

export function truncate(str: string, maxLength: number): string {
  if (!str || str.length <= maxLength) return str;
  return `${str.slice(0, maxLength)}...`;
}
