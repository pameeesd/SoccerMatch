import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import type { AppBarActionProps } from './types';

/**
 * AppBarAction — Botón de acción con ícono para la barra superior con soporte para badge de notificaciones.
 */
export function AppBarAction({ iconName, badgeCount, onPress }: AppBarActionProps) {
  return (
    <Pressable onPress={onPress} style={styles.actionBtn} accessibilityRole="button">
      <Icon name={iconName} size="md" color={theme.colors.text.primary} />
      {typeof badgeCount === 'number' && badgeCount > 0 ? (
        <View style={styles.badge}>
          <Text variant="label.xs" style={styles.badgeText}>
            {badgeCount > 99 ? '99+' : badgeCount}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  actionBtn: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg.surface,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: theme.colors.semantic.danger,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 4,
    minWidth: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    lineHeight: 12,
  },
});

export default AppBarAction;
