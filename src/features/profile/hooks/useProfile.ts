import { useState } from 'react';
import {
  MOCK_PLAYER_PROFILE,
  MOCK_PLAYER_STATS,
  MOCK_RECENT_MATCHES,
  MOCK_CLAN_SUMMARY,
  MOCK_TEAM_SUMMARY,
  MOCK_PERFORMANCE_POINTS,
} from '../mock/profile.mock';

export function useProfile() {
  const [profile] = useState(MOCK_PLAYER_PROFILE);
  const [stats] = useState(MOCK_PLAYER_STATS);
  const [performance] = useState(MOCK_PERFORMANCE_POINTS);
  const [recentMatches] = useState(MOCK_RECENT_MATCHES);
  const [clan] = useState(MOCK_CLAN_SUMMARY);
  const [team] = useState(MOCK_TEAM_SUMMARY);
  const [isLoading] = useState(false);
  const [isError] = useState(false);

  return {
    profile,
    stats,
    performance,
    recentMatches,
    clan,
    team,
    isLoading,
    isError,
  };
}

export default useProfile;
