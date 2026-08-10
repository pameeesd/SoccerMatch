import type { IconName } from '@/components/ui/Icon';

export type TopAppBarVariant = 'guest' | 'player' | 'coach' | 'organization' | 'venue';

export type TopAppBarRightAction = 'notification' | 'settings' | 'chat' | 'close' | 'search';
export type TopAppBarLeftAction = 'back' | 'close' | 'logo' | 'none';

export type TopAppBarProps = {
  variant?: TopAppBarVariant;
  title?: string;
  leftAction?: TopAppBarLeftAction;
  rightActions?: TopAppBarRightAction[] | React.ReactNode;
  showBack?: boolean;
  showClose?: boolean;
  onNotificationPress?: () => void;
  onMessagePress?: () => void;
  onSettingsPress?: () => void;
  onClosePress?: () => void;
  onBackPress?: () => void;
};

export type AppBarActionProps = {
  iconName: IconName;
  badgeCount?: number;
  onPress?: () => void;
};
