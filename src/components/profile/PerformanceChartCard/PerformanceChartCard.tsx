import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface PerformancePoint {
  label: string;
  personal: number;
  team: number;
}

export interface PerformanceChartCardProps {
  title?: string;
  year?: number;
  month?: string;
  points?: PerformancePoint[];
}

/**
 * PerformanceChartCard — Tarjeta de gráfico de evolución de rendimiento (Personal vs Equipo).
 * Renderiza los controles de año/mes, curvas de nivel y leyenda.
 */
export function PerformanceChartCard({
  title = 'Evolución',
  year = 2025,
  month = 'Enero',
}: PerformanceChartCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      {/* Header del gráfico */}
      <View style={styles.header}>
        <Text variant="body.mdStrong" style={styles.title}>
          {title}
        </Text>

        <View style={styles.controls}>
          <View style={styles.yearSelector}>
            <Icon name="chevron-left" size="xs" color={theme.colors.text.muted} />
            <Text variant="body.sm" color="muted">
              {year}
            </Text>
            <Icon name="chevron-right" size="xs" color={theme.colors.text.muted} />
          </View>

          <View style={styles.monthSelector}>
            <Text variant="body.sm" color="muted">
              {month}
            </Text>
            <Icon name="chevron-down" size="xs" color={theme.colors.text.muted} />
          </View>
        </View>
      </View>

      {/* Visual del Gráfico (Representación de Curva con Líneas de Grilla) */}
      <View style={styles.chartContainer}>
        {/* Guías Y */}
        <View style={styles.gridLines}>
          <View style={styles.gridRow}>
            <Text variant="label.xs" color="muted" style={styles.gridLabel}>
              10
            </Text>
            <View style={styles.gridLine} />
          </View>
          <View style={styles.gridRow}>
            <Text variant="label.xs" color="muted" style={styles.gridLabel}>
              7.5
            </Text>
            <View style={styles.gridLine} />
          </View>
          <View style={styles.gridRow}>
            <Text variant="label.xs" color="muted" style={styles.gridLabel}>
              5
            </Text>
            <View style={styles.gridLine} />
          </View>
          <View style={styles.gridRow}>
            <Text variant="label.xs" color="muted" style={styles.gridLabel}>
              2.5
            </Text>
            <View style={styles.gridLine} />
          </View>
        </View>

        {/* Punto Pico Promedio (8.0) */}
        <View style={styles.peakBadge}>
          <Text variant="label.xs" style={styles.peakText}>
            8.0
          </Text>
        </View>
        <View style={styles.peakPoint} />
        <View style={styles.peakDashedLine} />

        {/* Simulación Visual de Curvas de Rendimiento */}
        <View style={styles.curveContainer}>
          {/* Curva Personal (Verde) */}
          <View style={styles.personalCurveTrack}>
            <View style={[styles.curveWave, styles.greenWave1]} />
            <View style={[styles.curveWave, styles.greenWave2]} />
          </View>

          {/* Curva Equipo (Punteada Blanco) */}
          <View style={styles.teamCurveTrack}>
            <View style={[styles.curveWave, styles.whiteWave1]} />
          </View>
        </View>
      </View>

      {/* Leyenda */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: theme.colors.brand.primary }]} />
          <Text variant="body.sm" color="muted">
            Personal
          </Text>
        </View>

        <View style={styles.legendItem}>
          <View style={[styles.dot, { backgroundColor: theme.colors.text.primary }]} />
          <Text variant="body.sm" color="muted">
            Equipo
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing[4],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing[3],
  },
  title: {
    color: theme.colors.text.primary,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  yearSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chartContainer: {
    height: 120,
    position: 'relative',
    marginVertical: theme.spacing[2],
    justifyContent: 'center',
  },
  gridLines: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  gridLabel: {
    width: 24,
    fontSize: 9,
  },
  gridLine: {
    flex: 1,
    height: 1,
    backgroundColor: theme.colors.border.subtle,
  },
  peakBadge: {
    position: 'absolute',
    top: 14,
    left: '52%',
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 6,
    paddingVertical: 2,
    zIndex: 10,
  },
  peakText: {
    color: theme.colors.text.inverse,
    fontSize: 9,
    fontWeight: '700',
  },
  peakPoint: {
    position: 'absolute',
    top: 32,
    left: '55%',
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: theme.colors.brand.primary,
    zIndex: 10,
  },
  peakDashedLine: {
    position: 'absolute',
    top: 40,
    bottom: 0,
    left: '56%',
    width: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  curveContainer: {
    ...StyleSheet.absoluteFillObject,
    left: 32,
    justifyContent: 'center',
  },
  personalCurveTrack: {
    height: 60,
    width: '100%',
    position: 'relative',
  },
  teamCurveTrack: {
    height: 60,
    width: '100%',
    position: 'absolute',
    top: 10,
  },
  curveWave: {
    position: 'absolute',
    width: '100%',
    height: 48,
    borderRadius: theme.radius.lg,
  },
  greenWave1: {
    borderTopWidth: 3,
    borderColor: theme.colors.brand.primary,
    top: 10,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 40,
  },
  greenWave2: {
    borderBottomWidth: 3,
    borderColor: theme.colors.brand.primary,
    top: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 30,
  },
  whiteWave1: {
    borderTopWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    borderStyle: 'dashed',
    top: 25,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 20,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[5],
    marginTop: theme.spacing[2],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});

export default PerformanceChartCard;
