import React from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/theme';
import { Screen } from '@/components/layout';
import { SectionHeader, MatchCard, type MatchCardData } from '@/components/composite';
import { Button, EmptyState, Skeleton } from '@/components/ui';
import { useMatches } from '../hooks/useMatches';
import type { Match } from '../types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Deriva la forma que consume el Match Card del DS a partir del Match del backend. */
function toCardData(m: Match): MatchCardData {
  const d = new Date(m.scheduledAt);
  const valid = !isNaN(d.getTime());
  const live = m.status === 'live' || m.status === 'halftime';
  const final = m.status === 'finished' || m.status === 'closed';
  const state: MatchCardData['state'] = live ? 'live' : final ? 'final' : 'upcoming';

  const now = new Date();
  const sameDay = valid && d.toDateString() === now.toDateString();
  const subtitle = final ? 'Final' : sameDay ? 'Hoy' : valid ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}` : undefined;

  return {
    id: m.id,
    home: { name: m.home.name, crest: m.home.logo },
    away: { name: m.away.name, crest: m.away.logo },
    scoreHome: m.scoreHome ?? null,
    scoreAway: m.scoreAway ?? null,
    time: valid ? `${pad(d.getHours())}:${pad(d.getMinutes())}` : undefined,
    subtitle,
    state,
  };
}

/**
 * MatchListScreen — feature Matches.
 * Lista los partidos del usuario. Renderiza datos reales del hook (hoy mock).
 * `basePath` la hace agnóstica del shell: el mismo screen se monta en
 * (player)/matches y (coach)/matches pasando su propia ruta base.
 */
export function MatchListScreen({ basePath = '/(player)/matches' }: { basePath?: string }) {
  const router = useRouter();
  const { data, isLoading, refetch, isRefetching } = useMatches();

  return (
    <Screen scroll={false}>
      <FlatList
        data={data ?? []}
        keyExtractor={(m) => m.id}
        refreshing={isRefetching}
        onRefresh={refetch}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <SectionHeader
            title="Partidos"
            actionLabel="Crear"
            onAction={() => router.push(`${basePath}/create` as any)}
          />
        }
        renderItem={({ item }) => (
          <MatchCard
            data={toCardData(item)}
            onPress={() => router.push(`${basePath}/${item.id}` as any)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={
          isLoading ? (
            <View style={styles.loading}>
              <Skeleton height={96} />
              <Skeleton height={96} />
              <Skeleton height={96} />
            </View>
          ) : (
            <EmptyState
              title="Aún no tienes partidos"
              description="Crea tu primer partido y empieza a registrar métricas."
              action={
                <Button
                  label="Crear partido"
                  onPress={() => router.push(`${basePath}/create` as any)}
                />
              }
            />
          )
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { paddingTop: theme.spacing[2], paddingBottom: theme.spacing[8] },
  loading: { gap: theme.spacing[3], paddingTop: theme.spacing[2] },
  sep: { height: theme.spacing[3] },
});

export default MatchListScreen;
