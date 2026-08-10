// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { api } from '@/lib/api';
import type { Match } from '../types';

/**
 * Capa de acceso a datos del feature Partidos.
 * Por ahora devuelve MOCK para que el andamiaje renderice sin backend.
 * Reemplazar el cuerpo por las llamadas reales (api.get/post) cuando el
 * endpoint exista; la firma no cambia.
 */
const MOCK: Match[] = [
  {
    id: 'm1', type: 'OPEN_MATCH', status: 'live', scheduledAt: new Date().toISOString(),
    home: { id: 't1', name: 'Los Cracks' }, away: { id: 't2', name: 'FC Barrio' },
    scoreHome: 2, scoreAway: 1, venueName: 'Cancha El Roble', isOfficial: false,
  },
  {
    id: 'm2', type: 'TOURNAMENT_MATCH', status: 'ready', scheduledAt: new Date(Date.now() + 864e5).toISOString(),
    home: { id: 't3', name: 'Empresa A' }, away: { id: 't4', name: 'Empresa B' },
    venueName: 'Complejo Norte', isOfficial: true,
  },
];

export async function fetchMatches(): Promise<Match[]> {
  // return api.get<Match[]>('/matches');
  return new Promise((res) => setTimeout(() => res(MOCK), 300));
}

export async function fetchMatch(id: string): Promise<Match | undefined> {
  // return api.get<Match>(`/matches/${id}`);
  return new Promise((res) => setTimeout(() => res(MOCK.find((m) => m.id === id)), 200));
}

export type CreateMatchInput = {
  type: Match['type'];
  scheduledAt: string;
  venueName?: string;
};

export async function createMatch(input: CreateMatchInput): Promise<{ id: string }> {
  // return api.post<{ id: string }>('/matches', input);
  return new Promise((res) => setTimeout(() => res({ id: 'new' }), 300));
}
