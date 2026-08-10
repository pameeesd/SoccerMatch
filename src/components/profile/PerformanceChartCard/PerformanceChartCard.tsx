import React, { useState } from 'react';
import { StyleSheet, View, LayoutChangeEvent } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface PerformancePoint {
  label: string;
  value?: number;
  personal?: number;
  team?: number;
}

export interface PerformanceChartCardProps {
  title?: string;
  year?: number;
  month?: string;
  points?: PerformancePoint[];
}

const DEFAULT_POINTS: PerformancePoint[] = [
  { label: 'P1', value: 3 },
  { label: 'P2', value: 5 },
  { label: 'P3', value: 3 },
  { label: 'P4', value: 5 },
  { label: 'P5', value: 8 },
  { label: 'P6', value: 3 },
  { label: 'P7', value: 3 },
  { label: 'P8', value: 3 },
  { label: 'P9', value: 5 },
];

/**
 * PerformanceChartCard (Sprint 6.3) — Reconstrucción limpia 1:1 con Figma.
 * Sin hacks de margen, restas manuales ni compensaciones. El contenedor `chartContainer`
 * mide el ancho útil real mediante `onLayout` y renderiza el gráfico en su espacio nativo.
 */
export function PerformanceChartCard({
  title = 'Victoria vs Derrota',
  month = 'Enero',
  points = DEFAULT_POINTS,
}: PerformanceChartCardProps) {
  const [chartWidth, setChartWidth] = useState<number>(0);

  const handleChartLayout = (event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    if (width > 0 && width !== chartWidth) {
      setChartWidth(width);
    }
  };

  const chartData = {
    labels: points.map((p) => p.label),
    datasets: [
      {
        data: points.map((p) => p.value ?? p.personal ?? 0),
        color: () => '#00D46A',
        strokeWidth: 2.5,
      },
    ],
  };

  return (
    <Card level="surface" style={styles.card}>
      {/* 1. Header: Título y Controles */}
      <View style={styles.header}>
        <Text variant="body.mdStrong" style={styles.title}>
          {title}
        </Text>

        <View style={styles.controls}>
          <View style={styles.monthSelector}>
            <Icon name="chevron-left" size="xs" color={theme.colors.text.muted} />
            <Text variant="body.sm" color="muted">
              {month}
            </Text>
            <Icon name="chevron-right" size="xs" color={theme.colors.text.muted} />
          </View>

          <View style={styles.filterDropdown}>
            <Text variant="body.sm" color="muted">
              Libre
            </Text>
            <Icon name="chevron-down" size="xs" color={theme.colors.text.muted} />
          </View>
        </View>
      </View>

      {/* 2. Área del Gráfico: Medida nativamente por Flexbox sin restas manuales */}
      <View style={styles.chartContainer} onLayout={handleChartLayout}>
        {chartWidth > 0 && (
          <LineChart
            data={chartData}
            width={chartWidth}
            height={140}
            withDots={true}
            withInnerLines={true}
            withOuterLines={false}
            withVerticalLines={true}
            withHorizontalLines={false}
            withVerticalLabels={false}
            withHorizontalLabels={false}
            getDotColor={() => '#FFFFFF'}
            chartConfig={{
              backgroundColor: 'transparent',
              backgroundGradientFrom: 'transparent',
              backgroundGradientTo: 'transparent',
              backgroundGradientFromOpacity: 0,
              backgroundGradientToOpacity: 0,
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity * 0.15})`,
              labelColor: () => 'transparent',
              strokeWidth: 2.5,
              propsForDots: {
                r: '4',
                strokeWidth: '1.5',
                stroke: '#00D46A',
              },
              propsForBackgroundLines: {
                stroke: 'rgba(255, 255, 255, 0.12)',
                strokeDasharray: '',
              },
            }}
          />
        )}
      </View>

      {/* 3. Leyenda: Centrada al pie */}
      <View style={styles.legend}>
        <View style={styles.legendDot} />
        <Text variant="label.xs" color="muted" style={styles.legendText}>
          Últimos partidos
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing[4],
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing[2],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing[3],
  },
  title: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  monthSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  filterDropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  chartContainer: {
    width: '100%',
    marginVertical: theme.spacing[1],
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: theme.spacing[2],
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
  },
  legendText: {
    fontSize: 11,
  },
});

export default PerformanceChartCard;
