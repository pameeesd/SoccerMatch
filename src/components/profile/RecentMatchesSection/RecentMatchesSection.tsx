import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { MatchCard } from '@/components/composite/MatchCard';
import { theme } from '@/theme';

export interface RecentMatchesSectionProps {
  title?: string;
  matches: Array<React.ComponentProps<typeof MatchCard>['data']>;
  onMatchPress?: (id: string) => void;
}

/**
 * RecentMatchesSection — Sección reutilizable de partidos recientes que integra SectionHeader y MatchCard.
 */
export function RecentMatchesSection({
  title = 'Partidos Recientes',
  matches,
  onMatchPress,
}: RecentMatchesSectionProps) {
  if (!matches || matches.length === 0) return null;

  return (
    <View style={styles.container}>
      <SectionHeader title={title} />
      <View style={styles.list}>
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            data={match}
            onPress={() => onMatchPress?.(match.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[3],
    marginVertical: theme.spacing[3],
  },
  list: {
    gap: theme.spacing[3],
  },
});

export default RecentMatchesSection;
