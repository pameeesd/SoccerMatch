import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export type BackButtonProps = {
  onPress?: () => void;
};

/**
 * BackButton — Botón atrás estandarizado que consume el componente <Icon name="arrow-left" /> del DS.
 */
export function BackButton({ onPress }: BackButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel="Volver atrás"
    >
      <Icon name="arrow-left" size="md" color={theme.colors.text.primary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BackButton;
