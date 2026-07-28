import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { PlayerRosterItem, type RosterStatus } from '../PlayerRosterItem/PlayerRosterItem';
import { theme } from '@/theme';

export interface RosterPlayerData {
  id: string;
  name: string;
  position: string;
  status: RosterStatus;
  avatar?: string;
}

export interface PlayerRosterListProps {
  players: RosterPlayerData[];
  confirmedCount?: number;
  totalCount?: number;
}

/**
 * PlayerRosterList — Contenedor de la lista del plantel de jugadores para la Sala del Partido.
 */
export function PlayerRosterList({
  players,
  confirmedCount = 3,
  totalCount = 10,
}: PlayerRosterListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text variant="body.mdStrong" style={styles.title}>
          Jugadores
        </Text>
        <Text variant="label.xs" color="muted">
          {confirmedCount}/{totalCount} confirmados
        </Text>
      </View>

      <Card level="surface" style={styles.card}>
        {players.map((player, index) => (
          <PlayerRosterItem
            key={player.id}
            name={player.name}
            position={player.position}
            status={player.status}
            avatar={player.avatar}
            showDivider={index < players.length - 1}
          />
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[2],
    marginVertical: theme.spacing[2],
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[1],
  },
  title: {
    color: theme.colors.text.primary,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
  },
});

export default PlayerRosterList;
