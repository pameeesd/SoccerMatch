import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

/**
 * Checkbox — Tier 1. Espejo del componente Figma `Checkbox` (DS, 787:208).
 * Caja 20×20, radio 6. Estados:
 *  - Unchecked: sin fondo, borde border.strong 1.5
 *  - Checked:   fondo brand.primary + ✓ blanco (Inter SemiBold 14)
 *  - Disabled:  sin fondo, borde border.subtle 1, sin interacción
 */
export function Checkbox({
  checked,
  onChange,
  disabled = false,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  const boxStyle = checked
    ? { backgroundColor: theme.colors.brand.primary }
    : disabled
    ? { borderWidth: 1, borderColor: theme.colors.border.subtle }
    : { borderWidth: 1.5, borderColor: theme.colors.border.strong };

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={() => onChange?.(!checked)}
      style={[styles.box, boxStyle]}
    >
      {checked ? <Text style={styles.check}>✓</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { width: 20, height: 20, borderRadius: theme.radius.sm, alignItems: 'center', justifyContent: 'center' },
  check: { color: theme.colors.text.primary, fontFamily: theme.fonts.semibold, fontSize: 14, lineHeight: 20 },
});
export default Checkbox;
