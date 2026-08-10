import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon, type IconName } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface StatCardProps {
  value: string;
  label: string;
  prefix?: string;
  icon?: IconName;
  accent?: 'primary' | 'success' | 'warning';
}

/**
 * StatCard — Tarjeta individual de estadística (PRO Nivel, #13 Ranking, 13 Goles, 23 Partidos).
 * Diseñada para ajustarse en una fila de 4 columnas sin que el texto de la etiqueta se rompa.
 */
export function StatCard({ value, label, prefix, icon, accent }: StatCardProps) {
  const isGreenValue = accent === 'primary' || accent === 'success' || value === 'PRO';

  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.valueRow}>
        {prefix ? (
          <Text variant="headline.lg" style={styles.prefixText}>
            {prefix}
          </Text>
        ) : null}
        <Text
          variant="headline.lg"
          style={[styles.valueText, isGreenValue && styles.greenText]}
          numberOfLines={1}
        >
          {value}
        </Text>
      </View>

      <View style={styles.labelRow}>
        <Text
          variant="label.xs"
          color="muted"
          style={styles.labelText}
          numberOfLines={1}
        >
          {label}
        </Text>
        {icon ? <Icon name={icon} size="xs" color={theme.colors.text.muted} /> : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: theme.radius.lg,
    minWidth: 68,
    gap: 4,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefixText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
    fontSize: 18,
    lineHeight: 22,
  },
  valueText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 18,
    lineHeight: 22,
  },
  greenText: {
    color: theme.colors.brand.primary,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  labelText: {
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.2,
    textTransform: 'uppercase',
  },
});

export default StatCard;
