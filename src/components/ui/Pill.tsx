import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

export function Pill({ label, variant = 'primary', disabled = false, onPress }: {
  label: string; variant?: 'primary' | 'secondary'; disabled?: boolean; onPress?: () => void;
}) {
  const v = variant === 'secondary'
    ? { bg: theme.colors.bg.surfaceRaised, fg: theme.colors.text.secondary }
    : { bg: theme.colors.brand.primary, fg: theme.colors.text.primary };
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" style={[styles.base, { backgroundColor: v.bg }]}>
      <Text variant="label.md" style={{ color: v.fg, fontSize: 13, lineHeight: 16 }}>{label}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  base: { height: 30, borderRadius: theme.radius.pill, paddingHorizontal: theme.spacing[4], flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
export default Pill;
