/** Utilidades transversales. Mantener puras y sin dependencias de UI. */

export * from './formatDate';

/** Formatea minutos a "mm'". Placeholder; reemplazar por date-fns/dayjs si se adopta. */
export function formatMinute(min: number): string {
  return `${min}'`;
}

/** Iniciales a partir de un nombre (máx 2). */
export function initialsFrom(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase() ?? '').join('');
}
