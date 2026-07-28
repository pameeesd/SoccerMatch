import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Avatar } from '@/components/ui/Avatar';
import { Text } from '@/components/ui/Text';
import { Badge } from '@/components/ui/Badge';
import { theme } from '@/theme';

export type RosterStatus = 'confirmed' | 'invited' | 'pending';

export interface PlayerRosterItemProps {
  name: string;
  position: string;
  status: RosterStatus;
  avatar?: string;
  showDivider?: boolean;
}

const BADGE_CONFIG: Record<RosterStatus, { label: string; tone: React.ComponentProps<typeof Badge>['tone'] }> = {
  confirmed: { label: '✓ Confirmado', tone: 'live' },
  invited: { label: 'Invitado', tone: 'neutral' },
  pending: { label: 'Pendiente', tone: 'warning' },
};

/**
 * PlayerRosterItem — Item individual de jugador en el plantel de la Sala de Partido.
 */
export function PlayerRosterItem({
  name,
  position,
  status,
  avatar,
  showDivider = true,
}: PlayerRosterItemProps) {
  const badge = BADGE_CONFIG[status] ?? BADGE_CONFIG.pending;

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <View style={styles.left}>
          <Avatar name={name} uri={avatar} size="sm" />
          <View style={styles.textWrap}>
            <Text variant="body.mdStrong" style={styles.name} numberOfLines={1}>
              {name}
            </Text>
            <Text variant="body.sm" color="muted">
              {position}
            </Text>
          </View>
        </View>

        <Badge label={badge.label} tone={badge.tone} />
      </View>

      {showDivider ? <View style={styles.divider} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    flex: 1,
  },
  textWrap: {
    gap: 2,
    flex: 1,
  },
  name: {
    color: theme.colors.text.primary,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.subtle,
    marginLeft: theme.spacing[4] + 32 + theme.spacing[3],
  },
});

export default PlayerRosterItem;
