import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LogoSoccerMatch } from '@/components/layout/LogoSoccerMatch';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import { AppBarAction } from './AppBarAction';
import { BackButton } from './BackButton';
import type { TopAppBarProps } from './types';

/**
 * TopAppBar — Header genérico adaptable según variante (guest, player, coach, organization, venue).
 * Totalmente desacoplado de Expo Router.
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
        {rightActions ? (
          rightActions
        ) : variant === 'guest' ? (
          <AppBarAction iconName="bell" onPress={onNotificationPress} />
        ) : (
          <>
            <AppBarAction iconName="message" onPress={onMessagePress} />
            <AppBarAction iconName="bell" onPress={onNotificationPress} />
          </>
        )}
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
