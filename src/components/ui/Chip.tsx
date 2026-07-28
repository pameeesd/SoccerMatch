import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

/**
 * Chip — Tier 1. Espejo del componente Figma `Chip` (DS, 738:1471).
 * Pill, alto 32, px 12, texto label.md. Estados:
 *  - Unselected: sin fondo, borde border.default, texto text.secondary
 *  - Selected:   fondo brand.primary SÓLIDO, sin borde, texto blanco
 *  - Disabled:   sin fondo, borde border.subtle, texto text.disabled
 */
export function Chip({
  label,
  selected = false,
  disabled = false,
  leading,
  count,
  onPress,
}: {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  leading?: React.ReactNode;
  /** Burbuja de conteo del DS (prop "Show count"). */
  count?: number;
  onPress?: () => void;
}) {
  const state = disabled ? STATE.disabled : selected ? STATE.selected : STATE.unselected;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      style={[
        styles.base,
        { backgroundColor: state.bg },
        state.border ? { borderWidth: 1, borderColor: state.border } : null,
      ]}
    >
      {leading ? <View>{leading}</View> : null}
      <Text variant="label.md" style={{ color: state.fg }}>{label}</Text>
      {typeof count === 'number' ? (
        <View style={styles.count}>
          <Text variant="label.sm" style={{ color: theme.colors.text.primary }}>{String(count)}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const STATE = {
  unselected: { bg: 'transparent', fg: theme.colors.text.secondary, border: theme.colors.border.default },
  selected: { bg: theme.colors.brand.primary, fg: theme.colors.text.primary, border: undefined as string | undefined },
  disabled: { bg: 'transparent', fg: theme.colors.text.disabled, border: theme.colors.border.subtle },
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[1],
    height: 32,
    paddingHorizontal: theme.spacing[3],
    borderRadius: theme.radius.pill,
  },
  count: {
    backgroundColor: 'rgba(255,255,255,0.25)', // DS: blanco @ 25%
    borderRadius: theme.radius.pill,
    paddingHorizontal: 6,
    paddingVertical: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default Chip;
