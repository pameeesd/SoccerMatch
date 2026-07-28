import type { IconName } from '@/components/ui/Icon';
import type { MatchCardData } from '@/components/composite/MatchCard';

export interface DateItem {
  id: string;
  label: string;
  subtitle: string;
  badge?: string;
}

export interface NewsItem {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
}

export type Match = MatchCardData;

export interface HomeState {
  dates: DateItem[];
  selectedDate: string;
  matches: Match[];
  news: NewsItem[];
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
}
