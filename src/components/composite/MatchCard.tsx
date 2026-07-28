import React from 'react';
import { Image, Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';

export type MatchState = 'upcoming' | 'live' | 'final' | 'sooner' | 'recruiting' | 'finished' | 'cancelled';
export type MatchCardVariant = 'live' | 'scheduled' | 'recruiting';

export type MatchCardData = {
  id: string;
  home?: { name: string; crest?: string };
  away?: { name: string; crest?: string };
  scoreHome?: number | null;
  scoreAway?: number | null;
  time?: string;          // "19:00" / "45' · 2T" / "Sáb 20:00"
  subtitle?: string;      // "Hoy" / "28/07" / "Fútbol 5 · Partido abierto"
  location?: string;      // "Cancha Maipú"
  playersSlots?: string;  // "7/10"
  state?: MatchState;
  variant?: MatchCardVariant;
  onJoinPress?: () => void;
};

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

export function MatchCard({ data, onPress }: { data: MatchCardData; onPress?: () => void }) {
  const isRecruiting = data.variant === 'recruiting' || data.state === 'recruiting' || !!data.playersSlots;
  const live = data.state === 'live' || data.variant === 'live';
  const featured = data.state === 'sooner';
  const showScores = (data.state === 'live' || data.state === 'final') && !isRecruiting;

  // Variante Recruiting (Partido Abierto / Buscando Jugadores - 1:1 Figma)
  if (isRecruiting) {
    return (
      <View style={[styles.card, styles.recruitingCard]}>
        {/* Header: Título y Pill 7/10 */}
        <View style={styles.recruitingHeader}>
          <Text variant="body.mdStrong" style={styles.recruitingTitle} numberOfLines={1}>
            {data.subtitle || 'Fútbol 5 · Partido abierto'}
          </Text>
          {data.playersSlots ? (
            <View style={styles.slotsPill}>
              <Text variant="label.xs" style={styles.slotsPillText}>
                {data.playersSlots}
              </Text>
            </View>
          ) : null}
        </View>

        {/* Info: Hora y Ubicación con Ícono de Reloj */}
        <View style={styles.recruitingMeta}>
          <Icon name="clock" size="xs" color={theme.colors.text.muted} />
          <Text variant="body.sm" color="muted">
            {data.time ? `${data.time} · ` : ''}{data.location || 'Cancha local'}
          </Text>
        </View>

        {/* Botón Principal: Unirme */}
        <Button
          label="Unirme"
          variant="primary"
          size="md"
          onPress={data.onJoinPress ?? onPress}
          style={styles.joinButton}
        />
      </View>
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
    padding: theme.spacing[4],
    gap: theme.spacing[3],
  },
  recruitingHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recruitingTitle: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    flex: 1,
    paddingRight: theme.spacing[2],
  },
  slotsPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: 3,
  },
  slotsPillText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  recruitingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  joinButton: {
    marginTop: theme.spacing[1],
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
  time: { width: 54, alignItems: 'center', gap: 2 },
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
