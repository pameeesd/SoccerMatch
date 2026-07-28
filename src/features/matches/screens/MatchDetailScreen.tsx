import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Screen } from '@/components/layout';
import { Card, Text, Avatar, Divider, EmptyState, Skeleton } from '@/components/ui';
import { MatchStatusBadge } from '../components/MatchStatusBadge';
import { useMatch } from '../hooks/useMatches';

/**
 * MatchDetailScreen — feature Matches.
 * Detalle de un partido. Recibe el id por params desde la ruta
 * app/(player)/matches/[id].tsx (useLocalSearchParams).
 */
export function MatchDetailScreen({ id }: { id: string }) {
  const { data: match, isLoading } = useMatch(id);

  if (isLoading) {
    return (
      <Screen>
        <Skeleton height={180} />
      </Screen>
    );
  }

  if (!match) {
    return (
      <Screen>
        <EmptyState
          icon="alert-circle-outline"
          title="Partido no encontrado"
          description="Es posible que se haya eliminado o que el enlace no sea válido."
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <Card p={5} style={styles.card}>
        <View style={styles.header}>
          <MatchStatusBadge status={match.status} />
          {match.venueName ? (
            <Text variant="label.sm" color="muted">{match.venueName}</Text>
          ) : null}
        </View>

        <View style={styles.score}>
          <Side name={match.home.name} logo={match.home.logo} />
          <View style={styles.scoreBox}>
            <Text variant="stat.hero">
              {(match.scoreHome ?? '-') + '  ·  ' + (match.scoreAway ?? '-')}
            </Text>
          </View>
          <Side name={match.away.name} logo={match.away.logo} />
        </View>
      </Card>

      <View style={styles.divider}>
        <Divider />
      </View>

      <Text variant="body.sm" color="muted">
        Eventos, alineaciones y métricas en vivo se conectan en el módulo Partidos
        (estados, eventos en tiempo real, scoring).
      </Text>
    </Screen>
  );
}

function Side({ name, logo }: { name: string; logo?: string }) {
  return (
    <View style={styles.side}>
      <Avatar uri={logo} name={name} size="lg" />
      <Text variant="body.mdStrong" numberOfLines={2} style={styles.sideName}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: theme.spacing[5] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  score: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  side: { alignItems: 'center', width: 96, gap: theme.spacing[2] },
  sideName: { textAlign: 'center' },
  scoreBox: { flex: 1, alignItems: 'center', paddingTop: theme.spacing[4] },
  divider: { marginVertical: theme.spacing[5] },
});

export default MatchDetailScreen;
