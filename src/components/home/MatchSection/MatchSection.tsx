import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { MatchCard } from '@/components/composite/MatchCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { theme } from '@/theme';

export interface MatchSectionProps {
  title: string;
  matches: Array<React.ComponentProps<typeof MatchCard>['data']>;
  onMatchPress?: (matchId: string) => void;
  onSeeAllPress?: () => void;
}

/**
 * MatchSection — Sección reutilizable para listas de partidos que integra SectionHeader y MatchCard.
 */
export function MatchSection({
  title,
  matches,
  onMatchPress,
  onSeeAllPress,
}: MatchSectionProps) {
  return (
    <View style={styles.container}>
      <SectionHeader title={title} onAction={onSeeAllPress} />
      {matches && matches.length > 0 ? (
        <View style={styles.list}>
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              data={match}
              onPress={() => onMatchPress?.(match.id)}
            />
          ))}
        </View>
      ) : (
        <EmptyState
          icon="soccer-field"
          title="Sin partidos programados"
          description="No hay partidos programados para la fecha seleccionada."
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing[4],
    gap: theme.spacing[3],
    marginTop: theme.spacing[3],
  },
  list: {
    gap: theme.spacing[3],
  },
});

export default MatchSection;
