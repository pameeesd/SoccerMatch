import { useState, useMemo } from 'react';
import type { StatsTab, AchievementCategory } from '../types/stats.types';
import {
  MOCK_PODIUM_USERS,
  MOCK_RANKING_USERS,
  MOCK_STATS_HISTORY,
  MOCK_STATS_MATCHES,
  MOCK_ACHIEVEMENTS,
} from '../mock/stats.mock';

export function useStats() {
  const [activeTab, setActiveTab] = useState<StatsTab>('ranking');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory>('todos');
  const [scopeFilter, setScopeFilter] = useState<'regional' | 'ciudad' | 'nacional'>('regional');

  const filteredRanking = useMemo(() => {
    if (!searchQuery.trim()) return MOCK_RANKING_USERS;
    return MOCK_RANKING_USERS.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const unlockedAchievements = useMemo(() => {
    return MOCK_ACHIEVEMENTS.filter(
      (a) =>
        a.isUnlocked &&
        (selectedCategory === 'todos' || a.category === selectedCategory)
    );
  }, [selectedCategory]);

  const lockedAchievements = useMemo(() => {
    return MOCK_ACHIEVEMENTS.filter(
      (a) =>
        !a.isUnlocked &&
        (selectedCategory === 'todos' || a.category === selectedCategory)
    );
  }, [selectedCategory]);

  return {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    scopeFilter,
    setScopeFilter,
    podium: MOCK_PODIUM_USERS,
    rankingUsers: filteredRanking,
    historyData: MOCK_STATS_HISTORY,
    recentMatches: MOCK_STATS_MATCHES,
    unlockedAchievements,
    lockedAchievements,
  };
}

export default useStats;
