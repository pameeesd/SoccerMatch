import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { theme } from '../../theme/theme';

interface TeamPill {
  id: string;
  name: string;
  badgeEmoji: string;
}

const TEAMS: TeamPill[] = [
  { id: '1', name: 'UCH', badgeEmoji: '🔵' },
  { id: '2', name: 'UC', badgeEmoji: '⚪' },
  { id: '3', name: 'COL', badgeEmoji: '⚫' },
  { id: '4', name: 'AI', badgeEmoji: '🔴' },
  { id: '5', name: 'CC', badgeEmoji: '🟢' },
];

export const TeamPills: React.FC = () => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {TEAMS.map((team) => (
        <TouchableOpacity key={team.id} style={styles.pill} activeOpacity={0.8}>
          <Text style={styles.emoji}>{team.badgeEmoji}</Text>
          <Text style={styles.text}>{team.name}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: theme.spacing[2],
  },
  pill: {
    backgroundColor: 'rgba(67, 67, 67, 0.6)',
    borderRadius: theme.radius.pill,
    height: 40,
    width: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing[2],
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  emoji: {
    fontSize: 14,
    marginRight: 4,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.text.primary,
  },
});
