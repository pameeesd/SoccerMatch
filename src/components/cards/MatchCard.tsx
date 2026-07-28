import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../common/Card';
import { StatusBadge } from '../common/StatusBadge';
import { theme } from '../../theme/theme';
import { MatchStatus } from '../../types';

interface MatchCardProps {
  id?: string;
  title: string;
  venueName: string;
  date: string;
  time: string;
  status: MatchStatus;
  homeTeam?: string;
  awayTeam?: string;
  homeScore?: number;
  awayScore?: number;
  pricePerPlayer?: number;
  playersNeeded?: number;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  title,
  venueName,
  date,
  time,
  status,
  homeTeam,
  awayTeam,
  homeScore,
  awayScore,
  pricePerPlayer,
  playersNeeded,
}) => {
  const getBadgeStatus = (): 'active' | 'pending' | 'completed' | 'cancelled' | 'live' | 'suspended' => {
    switch (status) {
      case 'LIVE': return 'live';
      case 'SUSPENDED': return 'suspended';
      case 'FINISHED': return 'completed';
      case 'CANCELLED': return 'cancelled';
      case 'WAITING_PLAYERS': return 'pending';
      default: return 'active';
    }
  };

  return (
    <Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.sub}>{venueName}</Text>
          <Text style={styles.date}>{date} • {time}</Text>

          {homeScore !== undefined && awayScore !== undefined && (
            <Text style={styles.scoreText}>Resultado: {homeScore} - {awayScore}</Text>
          )}

          {pricePerPlayer !== undefined && (
            <Text style={styles.fillInfo}>💰 ${pricePerPlayer.toLocaleString()} / jug. | Faltan: {playersNeeded || 1}</Text>
          )}
        </View>
        <StatusBadge status={getBadgeStatus()} label={status} />
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  sub: {
    fontSize: 13,
    color: theme.colors.brand.primary,
    marginTop: 2,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: theme.colors.text.muted,
    marginTop: 4,
  },
  scoreText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.colors.brand.neonAccent,
    marginTop: 4,
  },
  fillInfo: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.semantic.warning,
    marginTop: 4,
  },
});
