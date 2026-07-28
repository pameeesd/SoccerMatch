import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Avatar, Text, Icon } from '@/components/ui';

/**
 * PlayerRow — Tier 2. Espejo del componente Figma `Fila Miembro` (DS, 962:72).
 * Fila px16/py8: [rank · avatar 40 · nombre(+corona si líder)/posición · chip rating].
 * `leader` tiñe el fondo de verde @8%, pone el rank en verde y muestra la corona.
 * El chip de rating es verde @15% con el número en brand.
 */
export function PlayerRow({
  rank,
  name,
  subtitle,
  avatar,
  rating,
  leader = false,
  onPress,
}: {
  rank?: number | string;
  name: string;
  subtitle?: string;
  avatar?: string;
  rating?: number | string;
  leader?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.row, leader && styles.rowLeader]}>
      {rank != null ? (
        <Text style={[styles.rank, { color: leader ? theme.colors.brand.primary : theme.colors.text.secondary }]}>
          {String(rank)}
        </Text>
      ) : null}

      <Avatar uri={avatar} name={name} size="md" />

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text variant="body.mdStrong" numberOfLines={1} style={styles.name}>{name}</Text>
          {leader ? <Icon name="crown" size={16} color={theme.colors.text.primary} /> : null}
        </View>
        {subtitle ? <Text variant="body.sm" color="muted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>

      {rating != null ? (
        <View style={styles.ratingChip}>
          <Text style={styles.ratingText}>{String(rating)}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[2] },
  rowLeader: { backgroundColor: '#07BB6514' }, // brand @8%
  rank: { fontFamily: theme.fonts.semibold, fontSize: 14, lineHeight: 20, minWidth: 20, textAlign: 'center' },
  info: { flex: 1, gap: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  name: { flexShrink: 1 },
  ratingChip: { borderRadius: 8, paddingHorizontal: theme.spacing[2] + 2, paddingVertical: theme.spacing[1], backgroundColor: '#07BB6526' }, // brand @15%
  ratingText: { fontFamily: theme.fonts.semibold, fontSize: 13, lineHeight: 16, color: theme.colors.brand.primary },
});
export default PlayerRow;
