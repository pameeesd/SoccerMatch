export type MatchStatus = 
  | 'DRAFT'
  | 'WAITING_PLAYERS'
  | 'CONFIRMED'
  | 'PENDING_VENUE'
  | 'READY'
  | 'LIVE'
  | 'PAUSED'
  | 'HALFTIME'
  | 'SUSPENDED'
  | 'FINISHED'
  | 'RATING_PHASE'
  | 'CLOSED'
  | 'CANCELLED'
  | 'SCHEDULED';

export type OfficialResultStatus = 'DRAFT' | 'PROVISIONAL' | 'FINALIZED';

export type SuspensionReason = 'WEATHER' | 'NO_SHOW' | 'FIELD_ISSUE' | 'INCIDENT' | 'OTHER';

export interface OfficialResult {
  id: string;
  matchId: string;
  tournamentId: string;
  homeScore: number;
  awayScore: number;
  status: OfficialResultStatus;
  refereeName?: string;
  refereeNotes?: string;
}

export interface Match {
  id: string;
  title: string;
  venueName: string;
  date: string;
  time: string;
  status: MatchStatus;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  pricePerPlayer?: number;
  playersNeeded?: number;
  officialResult?: OfficialResult;
}
