import React from 'react';
import { View, StyleSheet, type ViewStyle } from 'react-native';
import { theme } from '@/theme';

/**
 * Skeleton — Tier 1. Espejo del componente Figma `Skeleton` (DS, 980:30).
 * Primitivo `Skeleton` (bloque) + los 3 tipos compuestos del DS: Fila / Card / Lista.
 * Colores DS: base = bg/surface-raised (#353A38); tono tenue = #353A38 @55%.
 * Animación (shimmer) se agrega con reanimated cuando se integre; hoy estático.
 */
const BASE = theme.colors.bg.surfaceRaised;   // #353A38
const DIM = 'rgba(53,58,56,0.55)';            // #353A38 @55%

export function Skeleton({ width = '100%', height = 16, radius = theme.radius.sm, color = BASE, style }: {
  width?: ViewStyle['width']; height?: number; radius?: number; color?: string; style?: ViewStyle;
}) {
  return <View style={[{ width, height, borderRadius: radius, backgroundColor: color }, style]} />;
}

/** Fila: avatar 44 + dos barras (150×12 · 100×10 tenue). */
export function SkeletonRow() {
  return (
    <View style={styles.row}>
      <View style={styles.ellipse} />
      <View style={styles.rowText}>
        <Skeleton width={150} height={12} radius={6} />
        <Skeleton width={100} height={10} radius={5} color={DIM} />
      </View>
    </View>
  );
}

/** Card: bloque 130 + barra 220×14 + barra 150×12 tenue, dentro de card surface. */
export function SkeletonCard() {
  return (
    <View style={styles.cardOuter}>
      <View style={styles.card}>
        <Skeleton width="100%" height={130} radius={10} />
        <Skeleton width={220} height={14} radius={6} />
        <Skeleton width={150} height={12} radius={6} color={DIM} />
      </View>
    </View>
  );
}

/** Lista: N filas apiladas (default 3). */
export function SkeletonList({ rows = 3 }: { rows?: number }) {
  return (
    <View>
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3] },
  ellipse: { width: 44, height: 44, borderRadius: 22, backgroundColor: BASE },
  rowText: { gap: theme.spacing[2] },
  cardOuter: { paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[3] },
  card: { backgroundColor: theme.colors.bg.surface, padding: theme.spacing[3], borderRadius: theme.radius.lg, gap: 10 },
});
export default Skeleton;
