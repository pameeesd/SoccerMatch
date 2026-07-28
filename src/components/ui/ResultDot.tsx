import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type Result = 'win' | 'draw' | 'loss';

/**
 * ResultDot — Tier 1. Espejo del componente Figma `Result Dot` (DS, 787:276).
 * Círculo de 20px con una letra Bold 11 blanca. Para rachas de resultados (G/E/P).
 *  - win  → verde brand · "G"
 *  - draw → ámbar warning · "E"
 *  - loss → rojo danger · "P"
 */
export function ResultDot({ result, letter }: { result: Result; letter?: string }) {
  const r = RESULT[result];
  return (
    <View style={[styles.base, { backgroundColor: r.bg }]}>
      <Text variant="label.xs" style={styles.letter}>{letter ?? r.letter}</Text>
    </View>
  );
}

const RESULT: Record<Result, { bg: string; letter: string }> = {
  win: { bg: theme.colors.brand.primary, letter: 'G' },
  draw: { bg: theme.colors.semantic.warning, letter: 'E' },
  loss: { bg: theme.colors.semantic.danger, letter: 'P' },
};

const styles = StyleSheet.create({
  base: { width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  letter: { color: theme.colors.text.primary, fontSize: 11, lineHeight: 14 },
});
export default ResultDot;
