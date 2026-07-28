import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';
import type { BottomNavigationItemProps } from './types';

/**
 * BottomNavigationItem — Ítem individual de navegación inferior.
 * Decide automáticamente el color del ícono y texto según el estado active/inactive.
 * Desacoplado de Expo Router.
 */
export function BottomNavigationItem({
  label,
  iconName,
  active,
  onPress,
}: BottomNavigationItemProps) {
  const color = active ? theme.colors.brand.primary : theme.colors.text.secondary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={styles.item}
    >
      <Icon name={iconName} size="md" color={color} />
      <Text
        variant="label.sm"
        style={[
          styles.label,
          { color },
          active && { fontFamily: theme.fonts.semibold },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: theme.spacing[2],
  },
  label: {
    fontSize: 11,
    lineHeight: 14,
    textTransform: 'none',
  },
});

export default BottomNavigationItem;
