export type StatsTab = 'ranking' | 'historial' | 'logros';

export interface RankingUser {
  rank: number;
  name: string;
  avatar?: string;
  rating: number;
  isCurrentUser?: boolean;
}

export type AchievementRarity = 'comun' | 'poco_comun' | 'raro' | 'legendario';
export type AchievementCategory = 'todos' | 'goles' | 'asistencias' | 'participacion';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  rarity: AchievementRarity;
  exp: number;
  isUnlocked: boolean;
  category: AchievementCategory;
}

export interface StatsHistoryData {
  matchesPlayed: number;
  matchesWon: number;
  winRate: number;
}
