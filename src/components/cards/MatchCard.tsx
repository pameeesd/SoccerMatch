import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '../common/Card';
import { StatusBadge } from '../common/StatusBadge';
import { theme } from '../../theme/theme';

interface MatchCardProps {
  title: string;
  venueName: string;
  date: string;
  time: string;
  status: 'active' | 'pending' | 'completed' | 'cancelled';
  statusLabel: string;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  title,
  venueName,
  date,
  time,
  status,
  statusLabel,
}) => {
  return (
    <Card>
      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.sub}>{venueName}</Text>
          <Text style={styles.date}>{date} • {time}</Text>
        </View>
        <StatusBadge status={status} label={statusLabel} />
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
    fontSize: 16,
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
});
