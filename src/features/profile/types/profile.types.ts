import type { MatchCardData } from '@/components/composite/MatchCard';
import type { StatCardProps } from '@/components/profile/StatCard';
import type { PerformancePoint } from '@/components/profile/PerformanceChartCard';

export interface PlayerProfileData {
  id: string;
  name: string;
  position: string;
  friends: number;
  avatar?: string;
}

export interface ClubSummaryData {
  id: string;
  title: string;
  subtitle: string;
  ranking: string;
  borderAccent: 'gold' | 'blue' | 'none';
}

export interface ProfileState {
  profile: PlayerProfileData;
  stats: StatCardProps[];
  performance: PerformancePoint[];
  recentMatches: MatchCardData[];
  clan: ClubSummaryData;
  team: ClubSummaryData;
  isLoading: boolean;
  isError: boolean;
}
