import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';

/**
 * Toggle — Tier 1. Espejo del componente Figma `Toggle` (DS, 785:194).
 * Track 44×24 pill (padding 2), thumb 20px blanco. Estados:
 *  - Off:      track bg/surface-raised, thumb a la izquierda
 *  - On:       track brand.primary, thumb a la derecha
 *  - Disabled: track sunken @50%, sin interacción
 * (En Figma el estado "On" está mal nombrado como "State3" — pendiente de limpieza.)
 */
export function Toggle({
  value,
  onValueChange,
  disabled = false,
}: {
  value: boolean;
  onValueChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  const trackBg = disabled
    ? 'rgba(31,35,34,0.5)' // sunken #1F2322 @50%
    : value
    ? theme.colors.brand.primary
    : theme.colors.bg.surfaceRaised;

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange?.(!value)}
      style={[styles.track, { backgroundColor: trackBg, justifyContent: value ? 'flex-end' : 'flex-start' }]}
    >
      <View style={styles.thumb} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: 44,
    height: 24,
    borderRadius: theme.radius.pill,
    padding: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumb: { width: 20, height: 20, borderRadius: 10, backgroundColor: theme.colors.text.primary },
});
export default Toggle;
