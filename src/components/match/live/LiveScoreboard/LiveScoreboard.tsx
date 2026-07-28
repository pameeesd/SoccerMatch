import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface LiveScoreboardProps {
  homeTeam: string;
  awayTeam: string;
  scoreHome: number;
  scoreAway: number;
  timeText?: string;
}

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

/**
 * LiveScoreboard — Marcador en vivo con enfrentamiento de equipos, goles y tiempo actual.
 */
export function LiveScoreboard({
  homeTeam,
  awayTeam,
  scoreHome,
  scoreAway,
  timeText = '45\' · 2do tiempo',
}: LiveScoreboardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.scoreboardRow}>
        {/* Equipo Local */}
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

        {/* Marcador */}
        <Text variant="headline.lg" style={styles.scoreText}>
          {scoreHome} - {scoreAway}
        </Text>

        {/* Equipo Visitante */}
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

      {/* Tiempo transcurrido en verde */}
      <View style={styles.timeRow}>
        <Icon name="clock" size="xs" color={theme.colors.brand.primary} />
        <Text variant="body.sm" style={styles.timeText}>
          {timeText}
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
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  timeText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
  },
});

export default LiveScoreboard;
