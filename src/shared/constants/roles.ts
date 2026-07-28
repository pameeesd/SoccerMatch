/**
 * SoccerMatch — Roles del Sistema
 */
import type { Role } from '@/types/db';

export const ROLES = {
  PLAYER: 'jugador',
  COACH: 'entrenador',
  VENUE: 'sede',
  ORGANIZATION: 'organizacion',
  GUEST: 'invitado',
} as const satisfies Record<string, Role>;

export type { Role };
