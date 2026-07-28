import type { ID, MatchStatus, MatchType } from '@/types';

// Re-export para que el feature tenga sus tipos en un solo punto.
export type { ID, MatchStatus, MatchType } from '@/types';

/** Modelo de partido que consume la UI (proyección del backend, no la tabla cruda). */
export type Match = {
  id: ID;
  type: MatchType;
  status: MatchStatus;
  scheduledAt: string; // ISO
  home: { id: ID; name: string; logo?: string };
  away: { id: ID; name: string; logo?: string };
  scoreHome?: number;
  scoreAway?: number;
  venueName?: string;
  isOfficial: boolean; // type === 'TOURNAMENT_MATCH'
};
