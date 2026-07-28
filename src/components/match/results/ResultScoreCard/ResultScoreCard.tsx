import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface ResultScoreCardProps {
  homeTeam: string;
  awayTeam: string;
  scoreHome: number;
  scoreAway: number;
  winnerText?: string;
}

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

/**
 * ResultScoreCard — Marcador final del partido con resumen de ganador.
 */
export function ResultScoreCard({
  homeTeam,
  awayTeam,
  scoreHome,
  scoreAway,
  winnerText = 'Los Tigres FC gana',
}: ResultScoreCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <Text variant="label.xs" color="muted" style={styles.finalLabel}>
        FINAL
      </Text>

      <View style={styles.scoreboardRow}>
        <View style={styles.teamCol}>
          <View style={styles.crestCircle}>
            <Text variant="body.sm" style={styles.crestText}>
              {initials(homeTeam)}
            </Text>
          </View>
          <Text variant="body.sm" style={styles.teamName} numberOfLines={1}>
            {homeTeam}
          </Text>
        </View>

        <Text variant="headline.lg" style={styles.scoreText}>
          {scoreHome} - {scoreAway}
        </Text>

        <View style={styles.teamCol}>
          <View style={styles.crestCircle}>
            <Text variant="body.sm" style={styles.crestText}>
              {initials(awayTeam)}
            </Text>
          </View>
          <Text variant="body.sm" style={styles.teamName} numberOfLines={1}>
            {awayTeam}
          </Text>
        </View>
      </View>

      <View style={styles.winnerTextRow}>
        <Text style={styles.trophyEmoji}>🏆</Text>
        <Text variant="body.sm" style={styles.winnerText}>
          {winnerText}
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
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  finalLabel: {
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  scoreboardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: theme.spacing[2],
  },
  teamCol: {
    alignItems: 'center',
    gap: theme.spacing[2],
    width: 90,
  },
  crestCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  crestText: {
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  teamName: {
    color: theme.colors.text.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  scoreText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 28,
    lineHeight: 34,
  },
  winnerTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  trophyEmoji: {
    fontSize: 14,
  },
  winnerText: {
    color: theme.colors.text.primary,
    fontWeight: '600',
  },
});

export default ResultScoreCard;
