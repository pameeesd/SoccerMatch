import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type RColor = 'great' | 'excellent' | 'good' | 'poor';
type RSize = 'xs' | 'sm' | 'md' | 'lg';
type RFormat = 'tag' | 'ghost';
type TextVariant = 'label.xs' | 'label.sm' | 'label.md' | 'stat.md';

/**
 * Rating — Tier 1. Espejo del componente Figma `Rating` (DS, 764:1622).
 * Muestra una nota (ej. "8.5") coloreada por calidad. 4 colores × 4 tamaños × 2 formatos.
 *  - Tag:   fondo del color + texto blanco, radio 6.
 *  - Ghost: solo el número en el color (sin fondo).
 * Tamaños (Tag): xs h20/px6 · sm h24/px8 · md h32/px10 · lg h48/px16.
 */
export function Rating({
  value,
  color = 'great',
  size = 'md',
  format = 'tag',
}: {
  value: string | number;
  color?: RColor;
  size?: RSize;
  format?: RFormat;
}) {
  const c = theme.colors.rating[color];
  const tv = TEXT[size];
  const label = String(value);

  if (format === 'ghost') {
    return <Text variant={tv} style={{ color: c }}>{label}</Text>;
  }
  const p = PAD[size];
  return (
    <View style={[styles.tag, { backgroundColor: c, paddingHorizontal: p.ph, height: p.h }]}>
      <Text variant={tv} style={{ color: theme.colors.text.primary }}>{label}</Text>
    </View>
  );
}

const TEXT: Record<RSize, TextVariant> = { xs: 'label.xs', sm: 'label.sm', md: 'label.md', lg: 'stat.md' };
// Alturas FIJAS del DS (Tag): xs 20 · sm 24 · md 32 · lg 48. ph = padding horizontal.
const PAD: Record<RSize, { ph: number; h: number }> = {
  xs: { ph: 6, h: 20 },
  sm: { ph: 8, h: 24 },
  md: { ph: 10, h: 32 },
  lg: { ph: 16, h: 48 },
};

const styles = StyleSheet.create({
  tag: { alignSelf: 'flex-start', borderRadius: theme.radius.sm, alignItems: 'center', justifyContent: 'center' },
});
export default Rating;
