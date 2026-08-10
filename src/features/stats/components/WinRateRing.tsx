import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface WinRateRingProps {
  winRate: number; // e.g. 49
}

/**
 * WinRateRing — Gráfico de anillo circular de porcentaje de victorias 1:1 con Figma.
 * Muestra `49% Win Rate` sobre contenedor claro y translúcido.
 */
export function WinRateRing({ winRate = 49 }: WinRateRingProps) {
  const size = 135;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * winRate) / 100;

  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.content}>
        <Svg width={size} height={size} style={styles.svg}>
          {/* Círculo de fondo */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Círculo de progreso activo */}
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.colors.brand.primary}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </Svg>

        {/* Texto al centro del anillo */}
        <View style={styles.centerLabel}>
          <Text variant="display.md" style={styles.percentText}>
            {winRate}%
          </Text>
          <Text variant="label.xs" color="muted" style={styles.labelText}>
            Win Rate
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: theme.spacing[3],
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: 135,
    height: 135,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  svg: {
    position: 'absolute',
  },
  centerLabel: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  percentText: {
    color: theme.colors.text.primary,
    fontWeight: '800',
    fontSize: 26,
  },
  labelText: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
});

export default WinRateRing;
