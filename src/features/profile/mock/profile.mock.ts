import type {
  PlayerProfileData,
  ClubSummaryData,
} from '../types/profile.types';
import type { StatCardProps } from '@/components/profile/StatCard';
import type { PerformancePoint } from '@/components/profile/PerformanceChartCard';
import type { MatchCardData } from '@/components/composite/MatchCard';

export const MOCK_PLAYER_PROFILE: PlayerProfileData = {
  id: 'p1',
  name: 'Gabriel Salazar',
  position: 'Delantero · DC',
  friends: 124,
};

export const MOCK_PLAYER_STATS: StatCardProps[] = [
  { value: 'PRO', label: 'Nivel', icon: 'star', accent: 'primary' },
  { prefix: '#', value: '13', label: 'Ranking', icon: 'trophy', accent: 'primary' },
  { value: '13', label: 'Goles', icon: 'ball-football' },
  { value: '23', label: 'Partidos', icon: 'chart-bar' },
];

export const MOCK_RECENT_MATCHES: MatchCardData[] = [
  {
    id: 'pm1',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'Final - 19:00',
    state: 'final',
  },
  {
    id: 'pm2',
    home: { name: 'Los Tigres FC' },
    away: { name: 'Colo-Colo' },
    scoreHome: 2,
    scoreAway: 1,
    subtitle: 'Final - 19:00',
    state: 'final',
  },
];

export const MOCK_CLAN_SUMMARY: ClubSummaryData = {
  id: 'c1',
  title: 'Los Galácticos',
  subtitle: 'ID: #CLN88 · 26 miembros',
  ranking: '#15',
  borderAccent: 'gold',
};

export const MOCK_TEAM_SUMMARY: ClubSummaryData = {
  id: 't1',
  title: 'Colo Colo',
  subtitle: 'Primera División · Liga Primera',
  ranking: '#14',
  borderAccent: 'blue',
};

export const MOCK_PERFORMANCE_POINTS: PerformancePoint[] = [
  { label: 'Ene', personal: 6.5, team: 5.0 },
  { label: 'Feb', personal: 7.2, team: 6.0 },
  { label: 'Mar', personal: 8.0, team: 7.0 },
];
