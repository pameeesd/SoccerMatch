export type MatchStatus = 'SCHEDULED' | 'LIVE' | 'FINISHED' | 'CANCELLED';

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
}
