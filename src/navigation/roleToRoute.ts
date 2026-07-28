import type { Role } from '@/types';

/**
 * Mapeo rol activo -> ruta inicial (shell). Lo usa app/index.tsx para
 * redirigir tras detectar la sesión. El rol se resuelve en login:
 *  - jugador y entrenador tienen shells separados — (player) y (coach) — para
 *    mantener cada flujo ordenado; comparten features de src/features/.
 *  - sede y organización tienen panel propio (B2B).
 */
export const roleToRoute: Record<Role, string> = {
  invitado: '/(auth)/splash',
  jugador: '/(player)/home',
  entrenador: '/(coach)/home',
  sede: '/(venue)/dashboard',
  organizacion: '/(organization)/dashboard',
};
