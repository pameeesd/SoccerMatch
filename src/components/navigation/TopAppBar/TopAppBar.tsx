import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LogoSoccerMatch } from '@/components/layout/LogoSoccerMatch';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import { AppBarAction } from './AppBarAction';
import { BackButton } from './BackButton';
import type { TopAppBarProps, TopAppBarVariant } from './types';
import type { IconName } from '@/components/ui/Icon';

type ActionItemConfig = {
  type: 'bell' | 'message';
  iconName: IconName;
};

const ACTIONS_BY_VARIANT: Record<TopAppBarVariant, ActionItemConfig[]> = {
  guest: [{ type: 'bell', iconName: 'bell' }],
  player: [
    { type: 'message', iconName: 'message' },
    { type: 'bell', iconName: 'bell' },
  ],
  coach: [
    { type: 'message', iconName: 'message' },
    { type: 'bell', iconName: 'bell' },
  ],
  venue: [{ type: 'bell', iconName: 'bell' }],
  organization: [{ type: 'bell', iconName: 'bell' }],
};

/**
 * TopAppBar — Header genérico adaptable según variante (guest, player, coach, organization, venue).
 * Totalmente declarativo y desacoplado de Expo Router.
 */
export function TopAppBar({
  variant = 'guest',
  title,
  onNotificationPress,
  onMessagePress,
  rightActions,
  showBack = false,
  onBackPress,
}: TopAppBarProps) {
  const defaultActions = ACTIONS_BY_VARIANT[variant] ?? ACTIONS_BY_VARIANT.guest;

  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {showBack ? (
          <BackButton onPress={onBackPress} />
        ) : title ? (
          <Text variant="headline.md" style={styles.title}>
            {title}
          </Text>
        ) : (
          <LogoSoccerMatch />
        )}
      </View>

      <View style={styles.rightGroup}>
        {rightActions
          ? rightActions
          : defaultActions.map((action) => (
              <AppBarAction
                key={action.type}
                iconName={action.iconName}
                onPress={action.type === 'bell' ? onNotificationPress : onMessagePress}
              />
            ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    backgroundColor: 'transparent',
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  title: {
    color: theme.colors.text.primary,
  },
});

export default TopAppBar;
