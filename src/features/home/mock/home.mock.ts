import type { DateItem, NewsItem, Match } from '../types/home.types';

export const MOCK_HOME_DATES: DateItem[] = [
  { id: 'live', label: 'EN VIVO', subtitle: '', badge: 'live' },
  { id: '1601', label: 'HOY', subtitle: '16/01' },
  { id: '1701', label: 'SÁB', subtitle: '17/01' },
  { id: '1801', label: 'DOM', subtitle: '18/01' },
];

export const MOCK_HOME_MATCHES: Match[] = [
  {
    id: 'm1',
    home: { name: 'U. de Chile' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'LIGA LOCAL - 19:30',
    state: 'live',
  },
  {
    id: 'm2',
    home: { name: 'Audax Italiano' },
    away: { name: 'Iberia' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'PRIMERA B',
    state: 'final',
  },
];

export const MOCK_HOME_NEWS: NewsItem[] = [
  {
    id: 'n1',
    icon: 'ball-football',
    title: 'Torneo de Verano 2026',
    subtitle: 'Hace 2h - SoccerMatch',
  },
];
