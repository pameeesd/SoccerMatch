import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type Tone = 'neutral' | 'brand' | 'live' | 'warning' | 'danger' | 'info';
type Size = 'md' | 'sm';

/**
 * Badge — Tier 1. Espejo del componente Figma `Badge` (DS, 709:1437).
 * Tonos: Neutral, Brand, Live, Warning, Danger, Info × tamaños md/sm.
 * Texto en MAYÚSCULAS (Inter Bold) — md 12/16, sm 11/14. Radio sm (6).
 * `dot` activa el punto de color (boolean "Show dot" del DS); por defecto ON en `live`.
 */
export function Badge({
  label,
  tone = 'neutral',
  size = 'md',
  dot = tone === 'live', // DS: showDot=true gateado a Live → el punto viene por defecto en "EN VIVO"
}: {
  label: string;
  tone?: Tone;
  size?: Size;
  dot?: boolean;
}) {
  const c = TONE[tone];
  const s = SIZE[size];
  return (
    <View style={[styles.base, s.box, { backgroundColor: c.bg }]}>
      {dot ? <View style={[styles.dot, { backgroundColor: c.fg }]} /> : null}
      <Text variant={s.text} style={{ color: c.fg }}>{label}</Text>
    </View>
  );
}

/** Fondo (tinte) + color de texto por tono. */
const TONE: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: theme.colors.bg.surfaceRaised, fg: theme.colors.text.secondary },
  brand: { bg: theme.colors.brand.primarySubtle, fg: theme.colors.brand.primary },
  live: { bg: theme.colors.brand.primarySubtle, fg: theme.colors.brand.accent },
  warning: { bg: '#F5A6232E', fg: theme.colors.semantic.warning }, // warning @18%
  danger: { bg: '#D645452E', fg: theme.colors.semantic.danger },   // danger @18%
  info: { bg: '#4A9EFF2E', fg: theme.colors.semantic.info },       // info @18%
};

const SIZE: Record<Size, { box: object; text: 'label.sm' | 'label.xs' }> = {
  md: { box: { paddingHorizontal: theme.spacing[3], paddingVertical: 6 }, text: 'label.sm' },
  sm: { box: { paddingHorizontal: theme.spacing[2], paddingVertical: theme.spacing[1] }, text: 'label.xs' },
};

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: theme.spacing[1],
    borderRadius: theme.radius.sm,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
});
export default Badge;
