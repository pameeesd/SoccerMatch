import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { LogoSoccerMatch } from '@/components/layout/LogoSoccerMatch';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';
import { AppBarAction } from './AppBarAction';
import { BackButton } from './BackButton';
import type { TopAppBarProps, TopAppBarRightAction } from './types';

/**
 * TopAppBar — Header genérico totalmente configurable por pantalla.
 * Soporta leftAction (back, close, logo, none) y rightActions ([ 'notification', 'settings', 'chat', ... ]).
 */
export function TopAppBar({
  variant,
  title,
  leftAction,
  rightActions,
  showBack = false,
  showClose = false,
  onNotificationPress,
  onMessagePress,
  onSettingsPress,
  onClosePress,
  onBackPress,
}: TopAppBarProps) {
  // Determinar acción izquierda
  let effectiveLeft = leftAction;
  if (!effectiveLeft) {
    if (showBack) effectiveLeft = 'back';
    else if (showClose) effectiveLeft = 'close';
    else if (title) effectiveLeft = 'none';
    else effectiveLeft = 'logo';
  }

  // Determinar acciones derechas si no se pasan explícitamente
  let renderRightContent: React.ReactNode = null;
  if (Array.isArray(rightActions)) {
    renderRightContent = rightActions.map((action: TopAppBarRightAction, index) => {
      switch (action) {
        case 'notification':
          return (
            <AppBarAction
              key={`notif-${index}`}
              iconName="bell"
              onPress={onNotificationPress}
            />
          );
        case 'settings':
          return (
            <AppBarAction
              key={`sett-${index}`}
              iconName="settings"
              onPress={onSettingsPress}
            />
          );
        case 'chat':
          return (
            <AppBarAction
              key={`chat-${index}`}
              iconName="message"
              onPress={onMessagePress}
            />
          );
        case 'close':
          return (
            <AppBarAction
              key={`close-${index}`}
              iconName="x"
              onPress={onClosePress || onBackPress}
            />
          );
        default:
          return null;
      }
    });
  } else if (rightActions) {
    renderRightContent = rightActions;
  } else if (variant === 'player') {
    renderRightContent = (
      <>
        <AppBarAction iconName="message" onPress={onMessagePress} />
        <AppBarAction iconName="bell" onPress={onNotificationPress} />
      </>
    );
  } else if (variant === 'guest') {
    renderRightContent = <AppBarAction iconName="bell" onPress={onNotificationPress} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.leftGroup}>
        {effectiveLeft === 'back' && <BackButton onPress={onBackPress} />}
        {effectiveLeft === 'close' && (
          <Pressable
            onPress={onClosePress || onBackPress}
            style={styles.closeBtn}
            accessibilityRole="button"
            accessibilityLabel="Cerrar"
          >
            <Icon name="x" size="md" color={theme.colors.text.primary} />
          </Pressable>
        )}
        {effectiveLeft === 'logo' && <LogoSoccerMatch />}
        {title ? (
          <Text variant="headline.md" style={styles.title}>
            {title}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightGroup}>{renderRightContent}</View>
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
    fontSize: 20,
    fontWeight: '700',
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TopAppBar;
