import type {
  MatchLobbyData,
  LiveMatchData,
  MatchResultData,
} from '../types/match-lifecycle.types';

export const MOCK_MATCH_LOBBY: MatchLobbyData = {
  id: 'ml_1',
  homeTeam: 'Los Tigres',
  awayTeam: 'Defensa FC',
  dateTimeText: 'Sábado 14 jun · 20:00',
  venueText: 'Cancha Maipú · Fútbol 5',
  reservationConfirmed: true,
  confirmedCount: 3,
  totalCount: 10,
  players: [
    { id: 'p1', name: 'Diego Fuentes', position: 'Delantero', status: 'confirmed' },
    { id: 'p2', name: 'Carlos Méndez', position: 'Mediocampista', status: 'confirmed' },
    { id: 'p3', name: 'Matías Soto', position: 'Defensa', status: 'confirmed' },
    { id: 'p4', name: 'Javier Reyes', position: 'Arquero', status: 'invited' },
    { id: 'p5', name: 'Tomás Vera', position: 'Delantero', status: 'pending' },
  ],
};

export const MOCK_LIVE_MATCH: LiveMatchData = {
  id: 'lm_1',
  homeTeam: 'Los Tigres',
  awayTeam: 'Defensa FC',
  scoreHome: 2,
  scoreAway: 1,
  timeText: "45' · 2do tiempo",
  timeline: [
    { id: 'e1', minute: "12'", description: 'Gol — D. Fuentes (LT)', emoji: '⚽' },
    { id: 'e2', minute: "23'", description: 'Gol — C. Méndez (LT)', emoji: '⚽' },
    { id: 'e3', minute: "31'", description: 'Amarilla — M. Soto (LT)', emoji: '🟨' },
    { id: 'e4', minute: "40'", description: 'Gol — A. Pérez (DF)', emoji: '⚽' },
    { id: 'e5', minute: "30'", description: 'Gol — M. Torres (FW)', emoji: '⚽' },
    { id: 'e6', minute: "20'", description: 'Gol — L. Martínez (MF)', emoji: '⚽' },
    { id: 'e7', minute: "10'", description: 'Gol — J. Gómez (DF)', emoji: '⚽' },
    { id: 'e8', minute: "45'", description: 'Gol — S. Ruíz (FW)', emoji: '⚽' },
  ],
};

export const MOCK_MATCH_RESULT: MatchResultData = {
  id: 'mr_1',
  homeTeam: 'Los Tigres',
  awayTeam: 'Defensa FC',
  scoreHome: 2,
  scoreAway: 1,
  winnerText: 'Los Tigres FC gana',
  topScorer: {
    playerName: 'Juan Martín Lucero',
    goalsCount: 2,
  },
  rewards: [
    { id: 'r1', emoji: '⭐', title: 'Experiencia ganada', valueText: '+120 XP' },
    { id: 'r2', emoji: '🏆', title: 'Victoria registrada', valueText: '+1' },
  ],
  mvp: {
    playerName: 'Diego Fuentes',
    statsSummary: '2 goles · 1 asistencia',
  },
};
