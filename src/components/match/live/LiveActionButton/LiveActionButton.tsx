import React from 'react';
import { StyleSheet, Pressable, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { Icon, type IconName } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface LiveActionButtonProps {
  icon?: IconName;
  emoji?: string;
  label: string;
  onPress(): void;
}

/**
 * LiveActionButton — Botón configurable de acción rápida durante el partido en vivo (Gol, Asistencia, Tarjeta, Falta).
 */
export function LiveActionButton({
  icon,
  emoji,
  label,
  onPress,
}: LiveActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={styles.container}
    >
      <View style={styles.iconArea}>
        {emoji ? (
          <Text style={styles.emojiText}>{emoji}</Text>
        ) : icon ? (
          <Icon name={icon} size="sm" color={theme.colors.text.primary} />
        ) : null}
      </View>
      <Text variant="label.xs" style={styles.label}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[2],
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  iconArea: {
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 16,
  },
  label: {
    color: theme.colors.text.primary,
    fontWeight: '600',
    fontSize: 11,
  },
});

export default LiveActionButton;
