import type { Role } from '@/types';

/**
 * Mapeo rol activo -> ruta inicial (shell privado o invitado).
 */
export const roleToRoute: Record<Role, string> = {
  invitado: '/(guest)/home',
  jugador: '/(player)/home',
  entrenador: '/(coach)/home',
  sede: '/(venue)/dashboard',
  organizacion: '/(organization)/dashboard',
};
