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
        >
          {value}
        </Text>
      </View>

      <View style={styles.labelRow}>
        <Text variant="label.xs" color="muted" style={styles.labelText}>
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
    padding: theme.spacing[3],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    minWidth: 72,
    gap: 4,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prefixText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 24,
  },
  valueText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 20,
    lineHeight: 24,
  },
  greenText: {
    color: theme.colors.brand.primary,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  labelText: {
    fontSize: 11,
    lineHeight: 14,
  },
});

export default StatCard;
