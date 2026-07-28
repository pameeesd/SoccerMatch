/**
 * Segmentos de grupos privados que requieren sesión activa.
 */
export const PRIVATE_GROUPS = ['(player)', '(coach)', '(venue)', '(organization)'] as const;

/**
 * Determina si el segmento inicial de la ruta actual corresponde a una área privada protegida.
 */
export function isPrivateRoute(segment?: string): boolean {
  if (!segment) return false;
  return (PRIVATE_GROUPS as readonly string[]).includes(segment);
}
