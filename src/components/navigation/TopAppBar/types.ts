import type { IconName } from '@/components/ui/Icon';

export type TopAppBarVariant = 'guest' | 'player' | 'coach' | 'organization' | 'venue';

export type TopAppBarProps = {
  variant?: TopAppBarVariant;
  title?: string;
  onNotificationPress?: () => void;
  onMessagePress?: () => void;
  rightActions?: React.ReactNode;
  showBack?: boolean;
  onBackPress?: () => void;
};

export type AppBarActionProps = {
  iconName: IconName;
  badgeCount?: number;
  onPress?: () => void;
};
