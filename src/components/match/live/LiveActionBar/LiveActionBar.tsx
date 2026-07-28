import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LiveActionButton } from '../LiveActionButton/LiveActionButton';
import { theme } from '@/theme';

export interface LiveActionBarProps {
  onGoal(): void;
  onAssist(): void;
  onCard(): void;
  onFoul(): void;
}

/**
 * LiveActionBar — Barra de acciones rápidas durante el partido en vivo.
 */
export function LiveActionBar({
  onGoal,
  onAssist,
  onCard,
  onFoul,
}: LiveActionBarProps) {
  return (
    <View style={styles.container}>
      <LiveActionButton emoji="⚽" label="Gol" onPress={onGoal} />
      <LiveActionButton emoji="➕" label="Asist." onPress={onAssist} />
      <LiveActionButton emoji="🟨" label="Tarjeta" onPress={onCard} />
      <LiveActionButton emoji="🚫" label="Falta" onPress={onFoul} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    marginVertical: theme.spacing[2],
  },
});

export default LiveActionBar;
