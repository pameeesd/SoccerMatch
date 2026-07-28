import type { MatchCardData, MatchState, MatchCardVariant } from '@/components/composite/MatchCard';

export type MatchStatus = MatchState;

export interface Team {
  id: string;
  name: string;
  crest?: string;
  score?: number;
}

export interface PlayerSlot {
  filled: number;
  total: number;
}

export interface Match extends MatchCardData {
  status?: MatchStatus;
  dateText?: string;
}

export interface MatchesState {
  available: boolean;
  scheduledMatches: Match[];
  upcomingMatches: Match[];
  recruitingMatches: Match[];
  isLoading: boolean;
  isError: boolean;
}
