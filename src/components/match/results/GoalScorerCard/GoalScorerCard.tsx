import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Avatar } from '@/components/ui/Avatar';
import { theme } from '@/theme';

export interface GoalScorerCardProps {
  playerName: string;
  goalsCount: number;
  avatar?: string;
}

/**
 * GoalScorerCard — Tarjeta del máximo goleador del partido.
 */
export function GoalScorerCard({
  playerName,
  goalsCount,
  avatar,
}: GoalScorerCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.headerRow}>
        <Text variant="label.xs" style={styles.goleadorTitle}>
          GOLEADOR
        </Text>
        <Text variant="body.sm" style={styles.goalsCountText}>
          {goalsCount} GOLES
        </Text>
      </View>

      <View style={styles.playerRow}>
        <Avatar name={playerName} uri={avatar} size="md" />
        <Text variant="body.mdStrong" style={styles.playerName} numberOfLines={1}>
          {playerName}
        </Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing[2],
    gap: theme.spacing[3],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goleadorTitle: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  goalsCountText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  playerName: {
    color: theme.colors.text.primary,
    flex: 1,
  },
});

export default GoalScorerCard;
