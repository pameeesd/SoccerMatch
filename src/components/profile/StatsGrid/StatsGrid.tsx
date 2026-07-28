import React from 'react';
import { StyleSheet, View } from 'react-native';
import { StatCard, type StatCardProps } from '../StatCard/StatCard';
import { theme } from '@/theme';

export interface StatsGridProps {
  stats: StatCardProps[];
}

/**
 * StatsGrid — Organiza una lista de StatCard en fila horizontal de 4 columnas.
 */
export function StatsGrid({ stats }: StatsGridProps) {
  if (!stats || stats.length === 0) return null;

  return (
    <View style={styles.grid}>
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          value={stat.value}
          label={stat.label}
          prefix={stat.prefix}
          icon={stat.icon}
          accent={stat.accent}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[2],
    marginVertical: theme.spacing[2],
  },
});

export default StatsGrid;
