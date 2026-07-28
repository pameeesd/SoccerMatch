import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface MatchLobbyHeaderProps {
  homeTeam: string;
  awayTeam: string;
  homeLogo?: string;
  awayLogo?: string;
  dateTimeText: string;
  venueText: string;
  reservationConfirmed?: boolean;
}

const initials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('') || '?';

/**
 * MatchLobbyHeader — Encabezado de la Sala del Partido con enfrentamiento de equipos y detalles del encuentro.
 */
export function MatchLobbyHeader({
  homeTeam,
  awayTeam,
  dateTimeText,
  venueText,
  reservationConfirmed = true,
}: MatchLobbyHeaderProps) {
  return (
    <Card level="surface" style={styles.card}>
      {/* VS Header */}
      <View style={styles.teamsVsRow}>
        <View style={styles.teamCol}>
          <View style={styles.crestCircle}>
            <Text variant="body.sm" style={styles.crestText}>
              {initials(homeTeam)}
            </Text>
          </View>
          <Text variant="body.sm" style={styles.teamName} numberOfLines={1}>
            {homeTeam}
          </Text>
        </View>

        <Text variant="label.xs" color="muted" style={styles.vsText}>
          VS
        </Text>

        <View style={styles.teamCol}>
          <View style={styles.crestCircle}>
            <Text variant="body.sm" style={styles.crestText}>
              {initials(awayTeam)}
            </Text>
          </View>
          <Text variant="body.sm" style={styles.teamName} numberOfLines={1}>
            {awayTeam}
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Meta Rows */}
      <View style={styles.metaList}>
        <View style={styles.metaRow}>
          <Icon name="calendar" size="xs" color={theme.colors.text.muted} />
          <Text variant="body.sm" color="muted">
            {dateTimeText}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Icon name="map-pin" size="xs" color={theme.colors.text.muted} />
          <Text variant="body.sm" color="muted">
            {venueText}
          </Text>
        </View>

        {reservationConfirmed ? (
          <View style={styles.metaRow}>
            <Icon name="circle-check" size="xs" color={theme.colors.brand.primary} />
            <Text variant="body.sm" style={styles.confirmedText}>
              Reserva confirmada
            </Text>
          </View>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing[2],
    gap: theme.spacing[3],
  },
  teamsVsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[6],
    paddingVertical: theme.spacing[2],
  },
  teamCol: {
    alignItems: 'center',
    gap: theme.spacing[2],
    width: 90,
  },
  crestCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border.subtle,
  },
  crestText: {
    fontWeight: '700',
    color: theme.colors.text.primary,
  },
  teamName: {
    color: theme.colors.text.primary,
    fontWeight: '600',
    textAlign: 'center',
  },
  vsText: {
    fontWeight: '700',
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.subtle,
  },
  metaList: {
    gap: theme.spacing[2],
    alignItems: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  confirmedText: {
    color: theme.colors.brand.primary,
    fontWeight: '600',
  },
});

export default MatchLobbyHeader;
