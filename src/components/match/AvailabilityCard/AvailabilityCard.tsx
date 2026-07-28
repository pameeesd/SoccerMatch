import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Toggle } from '@/components/ui/Toggle';
import { theme } from '@/theme';

export interface AvailabilityCardProps {
  available: boolean;
  onToggle(value: boolean): void;
}

/**
 * AvailabilityCard — Tarjeta de disponibilidad del jugador ("Disponible para jugar") con Toggle.
 */
export function AvailabilityCard({ available, onToggle }: AvailabilityCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.textWrap}>
        <Text variant="body.mdStrong" style={styles.title}>
          Disponible para jugar
        </Text>
        <Text variant="body.sm" color="muted">
          Recibe invitaciones a partidos abiertos de tu zona
        </Text>
      </View>
      <Toggle value={available} onValueChange={onToggle} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginHorizontal: theme.spacing[4],
    marginVertical: theme.spacing[2],
  },
  textWrap: {
    gap: 2,
    flex: 1,
    paddingRight: theme.spacing[3],
  },
  title: {
    color: theme.colors.text.primary,
  },
});

export default AvailabilityCard;
