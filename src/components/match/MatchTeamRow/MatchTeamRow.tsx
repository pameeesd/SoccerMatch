import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface MatchTeamRowProps {
  team: string;
  logo?: string;
  score?: number;
}

/**
 * MatchTeamRow — Componente reutilizable para representar un equipo con escudo/iniciales, nombre y marcador.
 */
export function MatchTeamRow({ team, logo, score }: MatchTeamRowProps) {
  const initials = logo
    ? logo
    : team
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 3)
        .toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.shieldCircle}>
          <Text variant="label.xs" style={styles.initials}>
            {initials}
          </Text>
        </View>
        <Text variant="body.mdStrong" style={styles.teamName} numberOfLines={1}>
          {team}
        </Text>
      </View>
      {typeof score === 'number' ? (
        <Text variant="body.mdStrong" style={styles.scoreText}>
          {score}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  shieldCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  initials: {
    fontSize: 9,
    fontWeight: '700',
    color: theme.colors.text.secondary,
  },
  teamName: {
    color: theme.colors.text.primary,
    flex: 1,
  },
  scoreText: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    fontSize: 16,
    marginLeft: theme.spacing[2],
  },
});

export default MatchTeamRow;
