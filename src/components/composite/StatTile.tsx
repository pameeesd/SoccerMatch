import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';

/**
 * StatTile — Tier 2. Espejo del componente Figma `Métrica Básica` (DS, 1055:474).
 * Fila-métrica en card: valor (SemiBold 14, blanco) + etiqueta (Regular 13, muted).
 * Card surface, radio 14, borde border.default, padding 12·12·14·12 (igual shell
 * que Match Card). Ancho completo; apilar varias para una lista de métricas.
 */
export function StatTile({ value, label }: { value: string | number; label: string }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.value}>{String(value)}</Text>
        <Text variant="body.sm" color="muted">{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.bg.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    paddingLeft: theme.spacing[3],
    paddingTop: theme.spacing[3],
    paddingRight: 14,
    paddingBottom: theme.spacing[3],
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] + 2 }, // gap 10
  value: { fontFamily: theme.fonts.semibold, fontSize: 14, lineHeight: 20, color: theme.colors.text.primary },
});
export default StatTile;
