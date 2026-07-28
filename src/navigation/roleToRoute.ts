import type { Role } from '@/types';

/**
 * Mapeo rol activo -> ruta inicial (shell privado).
 */
export const roleToRoute: Record<Role, string> = {
  invitado: '/(public)/welcome',
  jugador: '/(player)/home',
  entrenador: '/(coach)/home',
  sede: '/(venue)/dashboard',
  organizacion: '/(organization)/dashboard',
};
