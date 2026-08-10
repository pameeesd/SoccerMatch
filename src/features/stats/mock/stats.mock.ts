import type { RankingUser, Achievement, StatsHistoryData } from '../types/stats.types';
import type { MatchCardData } from '@/components/composite/MatchCard';

export const MOCK_PODIUM_USERS: RankingUser[] = [
  { rank: 1, name: 'Lucas Assadi', rating: 9.8 },
  { rank: 2, name: 'Martín Martínez', rating: 9.7 },
  { rank: 3, name: 'Hernán Hernández', rating: 9.7 },
];

export const MOCK_RANKING_USERS: RankingUser[] = [
  { rank: 4, name: 'Alexis Sanchez', rating: 9.7 },
  { rank: 5, name: 'Alexis Sanchez', rating: 9.7 },
  { rank: 6, name: 'Alexis Sanchez', rating: 9.7 },
  { rank: 7, name: 'Alexis Sanchez', rating: 9.7 },
  { rank: 8, name: 'Alexis Sanchez', rating: 9.7 },
  { rank: 54, name: 'Gabriel Salazar (Tú)', rating: 9.7, isCurrentUser: true },
];

export const MOCK_STATS_HISTORY: StatsHistoryData = {
  matchesPlayed: 132,
  matchesWon: 65,
  winRate: 49,
};

export const MOCK_STATS_MATCHES: MatchCardData[] = [
  {
    id: 'sm1',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'Final - 19:00',
    state: 'final',
  },
  {
    id: 'sm2',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'Final - 19:00',
    state: 'final',
  },
  {
    id: 'sm3',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'Final - 19:00',
    state: 'final',
  },
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  // Obtenidos
  {
    id: 'ach1',
    title: 'Primer Partido',
    description: 'Registrar tu primer partido en la app',
    progress: 1,
    total: 1,
    rarity: 'comun',
    exp: 50,
    isUnlocked: true,
    category: 'participacion',
  },
  {
    id: 'ach2',
    title: 'Racha Activa',
    description: 'Registrar actividad durante 7 días seguidos',
    progress: 4,
    total: 7,
    rarity: 'poco_comun',
    exp: 100,
    isUnlocked: true,
    category: 'participacion',
  },
  {
    id: 'ach3',
    title: 'Goleador Implacable',
    description: 'Anotar 10 goles en la temporada',
    progress: 10,
    total: 10,
    rarity: 'raro',
    exp: 200,
    isUnlocked: true,
    category: 'goles',
  },
  // Por desbloquear
  {
    id: 'ach4',
    title: 'Asistente Estrella',
    description: 'Dar 15 asistencias en torneos oficiales',
    progress: 8,
    total: 15,
    rarity: 'poco_comun',
    exp: 150,
    isUnlocked: false,
    category: 'asistencias',
  },
  {
    id: 'ach5',
    title: 'Rey de la Cancha',
    description: 'Ser nombrado MVP en 5 partidos seguidos',
    progress: 2,
    total: 5,
    rarity: 'legendario',
    exp: 500,
    isUnlocked: false,
    category: 'goles',
  },
];
