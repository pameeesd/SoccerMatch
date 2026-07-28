import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Toggle } from '@/components/ui/Toggle';
import { theme } from '@/theme';

export interface MatchmakingCardProps {
  enabled: boolean;
  onToggle(value: boolean): void;
}

/**
 * MatchmakingCard — Tarjeta para activar la búsqueda automática de rivales con Toggle.
 */
export function MatchmakingCard({ enabled, onToggle }: MatchmakingCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.textWrap}>
        <Text variant="body.mdStrong" style={styles.title}>
          Buscar rival automáticamente
        </Text>
        <Text variant="body.sm" color="muted">
          Matchmaking por nivel y zona
        </Text>
      </View>
      <Toggle value={enabled} onValueChange={onToggle} />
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
    marginVertical: theme.spacing[3],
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

export default MatchmakingCard;
