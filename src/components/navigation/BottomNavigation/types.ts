import type { IconName } from '@/components/ui/Icon';

export type BottomTab = 'home' | 'matches' | 'stats' | 'profile';

export type BottomNavigationProps = {
  activeTab: BottomTab;
  onChange?: (tab: BottomTab) => void;
};

export type BottomNavigationItemProps = {
  tab: BottomTab;
  label: string;
  iconName: IconName;
  active: boolean;
  onPress?: () => void;
};
