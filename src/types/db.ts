/**
 * Tipos/enums compartidos del dominio. Espejo (parcial) del schema (~34 tablas).
 * Mantener alineado con 06_database_schema_v4.md. Ampliar a medida que se
 * tipan endpoints. NO es el ORM; es el contrato que consume el front.
 */

/** Rol con el que el usuario está operando la app (determina el shell de navegación). */
export type Role = 'invitado' | 'jugador' | 'entrenador' | 'sede' | 'organizacion';

/** Rol del staff dentro de una organización. */
export type OrgStaffRole = 'owner' | 'admin' | 'staff';

/** match_type */
export type MatchType = 'OPEN_MATCH' | 'TEAM_MATCH' | 'TRAINING_MATCH' | 'TOURNAMENT_MATCH';

/** matches.status (incluye 'suspended' agregado en v4). */
export type MatchStatus =
  | 'draft' | 'ready' | 'live' | 'halftime' | 'finished'
  | 'closed' | 'cancelled' | 'suspended';

/** official_results.status — lifecycle propio del resultado. */
export type OfficialResultStatus = 'draft' | 'provisional' | 'finalized';

/** tournaments.status */
export type TournamentStatus =
  | 'draft' | 'registration_open' | 'active' | 'paused' | 'finished' | 'archived';

export type ID = string;
