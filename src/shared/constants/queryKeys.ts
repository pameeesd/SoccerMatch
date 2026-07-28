/**
 * SoccerMatch — Claves de React Query
 */

export const QUERY_KEYS = {
  CURRENT_USER: ['current-user'],
  MATCHES: ['matches'],
  MATCH_DETAIL: (id: string) => ['matches', id],
  PROFILE: ['profile'],
  NOTIFICATIONS: ['notifications'],
  VENUES: ['venues'],
  LEAGUES: ['leagues'],
} as const;
