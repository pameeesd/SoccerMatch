export interface DateItem {
  id: string;
  label: string;
  subtitle: string;
  badge?: string;
}

export interface DateSelectorProps {
  dates: DateItem[];
  selected: string;
  onSelect(id: string): void;
}
