import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Avatar } from '@/components/ui/Avatar';
import { theme } from '@/theme';

export interface MVPCardProps {
  playerName: string;
  statsSummary: string;
  avatar?: string;
}

/**
 * MVPCard — Tarjeta de honor del Jugador Más Valioso (MVP) del partido con borde y corona dorados.
 */
export function MVPCard({ playerName, statsSummary, avatar }: MVPCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <Text variant="label.xs" style={styles.mvpTitle}>
        👑 MVP DEL PARTIDO
      </Text>

      <View style={styles.contentRow}>
        <View style={styles.left}>
          <Avatar name={playerName} uri={avatar} size="md" />
          <View style={styles.textWrap}>
            <Text variant="body.mdStrong" style={styles.name} numberOfLines={1}>
              {playerName}
            </Text>
            <Text variant="body.sm" color="muted">
              {statsSummary}
            </Text>
          </View>
        </View>

        <Text style={styles.crownEmoji}>👑</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    borderColor: 'rgba(245, 166, 35, 0.7)',
    marginVertical: theme.spacing[3],
    gap: theme.spacing[3],
  },
  mvpTitle: {
    color: '#F5A623',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  textWrap: {
    gap: 2,
    flex: 1,
  },
  name: {
    color: theme.colors.text.primary,
  },
  crownEmoji: {
    fontSize: 22,
  },
});

export default MVPCard;
