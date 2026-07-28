import type { Match } from '../types/match.types';

export const MOCK_SCHEDULED_MATCHES: Match[] = [
  {
    id: 'm_live_1',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    time: '19:00',
    subtitle: 'EN VIVO',
    state: 'live',
    variant: 'live',
  },
];

export const MOCK_UPCOMING_MATCHES: Match[] = [
  {
    id: 'm_up_1',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Defensa FC' },
    time: '20:00',
    subtitle: 'SÁBADO',
    state: 'upcoming',
    variant: 'scheduled',
  },
  {
    id: 'm_up_2',
    home: { name: 'Real Juvenil' },
    away: { name: 'Halcones' },
    time: '11:00',
    subtitle: 'DOMINGO',
    state: 'upcoming',
    variant: 'scheduled',
  },
];

export const MOCK_RECRUITING_MATCHES: Match[] = [
  {
    id: 'm_rec_1',
    subtitle: 'Fútbol 5 · Partido abierto',
    time: 'Hoy 20:00',
    location: 'Cancha Maipú',
    playersSlots: '7/10 jugadores',
    state: 'recruiting',
    variant: 'recruiting',
  },
];
