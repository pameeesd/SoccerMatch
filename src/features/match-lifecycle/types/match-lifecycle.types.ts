import type { RosterPlayerData } from '@/components/match/lobby/PlayerRosterList';
import type { TimelineEventData } from '@/components/match/live/MatchTimeline';
import type { MatchType } from '@/components/match/creation/MatchTypeSelector';

export type { MatchType, RosterPlayerData, TimelineEventData };

export interface MatchLobbyData {
  id: string;
  homeTeam: string;
  awayTeam: string;
  dateTimeText: string;
  venueText: string;
  reservationConfirmed: boolean;
  players: RosterPlayerData[];
  confirmedCount: number;
  totalCount: number;
}

export interface LiveMatchData {
  id: string;
  homeTeam: string;
  awayTeam: string;
  scoreHome: number;
  scoreAway: number;
  timeText: string;
  timeline: TimelineEventData[];
}

export interface MatchResultData {
  id: string;
  homeTeam: string;
  awayTeam: string;
  scoreHome: number;
  scoreAway: number;
  winnerText: string;
  topScorer: {
    playerName: string;
    goalsCount: number;
    avatar?: string;
  };
  rewards: Array<{
    id: string;
    emoji: string;
    title: string;
    valueText: string;
  }>;
  mvp: {
    playerName: string;
    statsSummary: string;
    avatar?: string;
  };
}

export interface MatchLifecycleState {
  matchType: MatchType;
  sportMode: string;
  dateTimeText: string;
  venueText: string;
  invitedPlayersText: string;
  matchmakingEnabled: boolean;
  lobby: MatchLobbyData;
  liveMatch: LiveMatchData;
  result: MatchResultData;
  isLoading: boolean;
  isError: boolean;
}
