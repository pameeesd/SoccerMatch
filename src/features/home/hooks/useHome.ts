import { useState, useCallback } from 'react';
import { MOCK_HOME_DATES, MOCK_HOME_MATCHES, MOCK_HOME_NEWS } from '../mock/home.mock';
import type { DateItem, NewsItem, Match } from '../types/home.types';

export function useHome() {
  const [dates] = useState<DateItem[]>(MOCK_HOME_DATES);
  const [selectedDate, setSelectedDate] = useState<string>('1601');
  const [matches] = useState<Match[]>(MOCK_HOME_MATCHES);
  const [news] = useState<NewsItem[]>(MOCK_HOME_NEWS);
  const [isLoading] = useState<boolean>(false);
  const [isError] = useState<boolean>(false);

  const selectDate = useCallback((id: string) => {
    setSelectedDate(id);
  }, []);

  // Partidos filtrados por fecha seleccionada (simulación sin backend)
  const filteredMatches = selectedDate === '1801' ? [] : matches;
  const isEmpty = filteredMatches.length === 0;

  return {
    dates,
    selectedDate,
    matches: filteredMatches,
    news,
    isLoading,
    isError,
    isEmpty,
    selectDate,
  };
}

export default useHome;
