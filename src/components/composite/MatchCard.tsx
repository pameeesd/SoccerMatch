import React from 'react';
import { Image, Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';

/**
 * MatchCard — Tier 2. Espejo del componente Figma `Match Card` (DS, 875:62).
 * Tarjeta de partido con 4 columnas: hora · divisor · equipos · marcador.
 * Estados (del DS): upcoming, live, final, sooner.
 *  - live  → subtítulo "EN VIVO" verde + marcador visible.
 *  - sooner→ borde verde (partido destacado).
 *  - upcoming/final → subtítulo (día/fecha) atenuado; sin marcador → "–".
 * No lleva badge: el estado se comunica por subtítulo, marcador y borde.
 */
export type MatchState = 'upcoming' | 'live' | 'final' | 'sooner';

export type MatchCardData = {
  id: string;
  home: { name: string; crest?: string };
  away: { name: string; crest?: string };
  scoreHome?: number | null;
  scoreAway?: number | null;
  time?: string;       // "19:00"
  subtitle?: string;   // "Hoy" / "28/07" (ignorado si state === 'live')
  state?: MatchState;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

export function MatchCard({ data, onPress }: { data: MatchCardData; onPress?: () => void }) {
  const live = data.state === 'live';
  const featured = data.state === 'sooner';
  const showScores = data.state === 'live' || data.state === 'final';

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, featured ? styles.cardFeatured : styles.cardDefault]}
    >
      {/* hora */}
      <View style={styles.time}>
        {data.time ? <Text style={styles.timeValue}>{data.time}</Text> : null}
        <Text style={[styles.timeSub, { color: live ? theme.colors.brand.primary : theme.colors.text.muted }]}>
          {live ? 'EN VIVO' : data.subtitle ?? ''}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* equipos */}
      <View style={styles.teams}>
        <TeamRow team={data.home} />
        <TeamRow team={data.away} />
      </View>

      {/* marcador */}
      <View style={styles.scores}>
        <Score value={showScores ? data.scoreHome : undefined} />
        <Score value={showScores ? data.scoreAway : undefined} />
      </View>
    </Pressable>
  );
}

function TeamRow({ team }: { team: { name: string; crest?: string } }) {
  return (
    <View style={styles.teamRow}>
      <View style={styles.crest}>
        {team.crest ? (
          <Image source={{ uri: team.crest }} style={styles.crestImg} />
        ) : (
          <Text style={styles.crestText}>{initials(team.name)}</Text>
        )}
      </View>
      <Text variant="body.md" numberOfLines={1} style={styles.teamName}>{team.name}</Text>
    </View>
  );
}

function Score({ value }: { value?: number | null }) {
  const has = value != null;
  return (
    <Text style={[styles.score, { color: has ? theme.colors.text.primary : theme.colors.text.muted }]}>
      {has ? String(value) : '–'}
    </Text>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: 14,
    borderWidth: 1,
    paddingLeft: theme.spacing[3],   // 12
    paddingTop: theme.spacing[3],    // 12
    paddingRight: 14,
    paddingBottom: theme.spacing[3], // 12
  },
  cardDefault: { borderColor: theme.colors.border.default },
  cardFeatured: { borderColor: theme.colors.brand.primary },

  time: { width: 44, alignItems: 'center', gap: 2 },
  timeValue: { fontFamily: theme.fonts.semibold, fontSize: 13, lineHeight: 16, color: theme.colors.text.primary },
  timeSub: { fontFamily: theme.fonts.bold, fontSize: 9, lineHeight: 11 },

  divider: { width: 1, height: 40, backgroundColor: theme.colors.border.default },

  teams: { flex: 1, gap: theme.spacing[2] },
  teamRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2] },
  crest: {
    width: 26, height: 26, borderRadius: 13,
    backgroundColor: theme.colors.bg.sunken,
    borderWidth: 1, borderColor: theme.colors.border.default,
    alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
  },
  crestImg: { width: 26, height: 26, borderRadius: 13 },
  crestText: { fontFamily: theme.fonts.bold, fontSize: 9, lineHeight: 11, color: theme.colors.text.secondary },
  teamName: { flex: 1, color: theme.colors.text.primary },

  scores: { alignItems: 'center', gap: theme.spacing[2], minWidth: 18 },
  score: { fontFamily: theme.fonts.semibold, fontSize: 14, lineHeight: 20 },
});
export default MatchCard;
