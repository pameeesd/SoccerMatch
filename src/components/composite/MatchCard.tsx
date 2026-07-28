import React from 'react';
import { Image, Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';
import { Badge } from '@/components/ui/Badge';

/**
 * MatchCard — Componente canónico de partido del DS.
 * Soporta variantes:
 *  - 'live'       → Marcador visible + badge/subtítulo EN VIVO.
 *  - 'scheduled'  → Partido agendado con fecha/hora.
 *  - 'recruiting' → Partido abierto buscando jugadores (lugar, horario, cupos 7/10).
 */
export type MatchState = 'upcoming' | 'live' | 'final' | 'sooner' | 'recruiting' | 'finished' | 'cancelled';
export type MatchCardVariant = 'live' | 'scheduled' | 'recruiting';

export type MatchCardData = {
  id: string;
  home?: { name: string; crest?: string };
  away?: { name: string; crest?: string };
  scoreHome?: number | null;
  scoreAway?: number | null;
  time?: string;          // "19:00"
  subtitle?: string;      // "Hoy" / "LIGA LOCAL - 19:30" / "Cancha Maipú"
  location?: string;      // "Cancha Maipú"
  playersSlots?: string;  // "7/10 jugadores"
  state?: MatchState;
  variant?: MatchCardVariant;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

export function MatchCard({ data, onPress }: { data: MatchCardData; onPress?: () => void }) {
  const isRecruiting = data.variant === 'recruiting' || data.state === 'recruiting' || !!data.playersSlots;
  const live = data.state === 'live' || data.variant === 'live';
  const featured = data.state === 'sooner';
  const showScores = (data.state === 'live' || data.state === 'final') && !isRecruiting;

  // Variante Recruiting (Partido Abierto / Buscando Jugadores)
  if (isRecruiting) {
    return (
      <Pressable onPress={onPress} style={[styles.card, styles.recruitingCard]}>
        <View style={styles.recruitingHeader}>
          <View style={styles.recruitingInfo}>
            <Text variant="body.mdStrong" style={styles.teamName} numberOfLines={1}>
              {data.subtitle || 'Fútbol 5 · Partido abierto'}
            </Text>
            <Text variant="body.sm" color="muted">
              {data.time ? `${data.time} · ` : ''}{data.location || 'Cancha local'}
            </Text>
          </View>
          <Badge label="BUSCANDO JUGADORES" tone="warning" />
        </View>

        {data.playersSlots ? (
          <View style={styles.slotsRow}>
            <View style={styles.slotsBarBg}>
              <View style={styles.slotsBarFill} />
            </View>
            <Text variant="label.xs" color="muted">
              {data.playersSlots}
            </Text>
          </View>
        ) : null}
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      style={[styles.card, featured ? styles.cardFeatured : styles.cardDefault]}
    >
      {/* Hora y estado */}
      <View style={styles.time}>
        {data.time ? <Text style={styles.timeValue}>{data.time}</Text> : null}
        <Text style={[styles.timeSub, { color: live ? theme.colors.brand.primary : theme.colors.text.muted }]}>
          {live ? 'EN VIVO' : data.subtitle ?? ''}
        </Text>
      </View>

      <View style={styles.divider} />

      {/* Equipos */}
      <View style={styles.teams}>
        {data.home ? <TeamRow team={data.home} /> : null}
        {data.away ? <TeamRow team={data.away} /> : null}
      </View>

      {/* Marcador */}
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
      <Text variant="body.md" numberOfLines={1} style={styles.teamName}>
        {team.name}
      </Text>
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
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    paddingLeft: theme.spacing[3],
    paddingTop: theme.spacing[3],
    paddingRight: 14,
    paddingBottom: theme.spacing[3],
  },
  cardDefault: { borderColor: theme.colors.border.default },
  cardFeatured: { borderColor: theme.colors.brand.primary },
  recruitingCard: {
    flexDirection: 'column',
    alignItems: 'stretch',
    borderColor: theme.colors.border.default,
    gap: theme.spacing[2],
  },
  recruitingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recruitingInfo: {
    gap: 2,
    flex: 1,
    paddingRight: theme.spacing[2],
  },
  slotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: 4,
  },
  slotsBarBg: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  slotsBarFill: {
    width: '70%',
    height: '100%',
    backgroundColor: theme.colors.semantic.warning,
    borderRadius: 3,
  },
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
