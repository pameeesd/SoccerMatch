import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';
import { Crest, StarButton, CardRow } from './cardKit';

export function GoleadorCard({ name, goals, label = 'GOLEADOR', statLabel = 'GOLES', crest, starred, onStarPress, onPress }: {
  name: string; goals: string | number; label?: string; statLabel?: string; crest?: string; starred?: boolean; onStarPress?: () => void; onPress?: () => void;
}) {
  return (
    <CardRow onPress={onPress}>
      <Crest size={36} label={name} uri={crest} borderColor={theme.colors.brand.primary} />
      <View style={styles.c}>
        <Text variant="label.xs" style={{ color: theme.colors.brand.primary }}>{label}</Text>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
      </View>
      <View style={styles.stat}>
        <Text variant="body.mdStrong">{String(goals)}</Text>
        <Text variant="label.xs" color="muted">{statLabel}</Text>
      </View>
      <StarButton starred={starred} onPress={onStarPress} />
    </CardRow>
  );
}
const styles = StyleSheet.create({ c: { flex: 1, gap: 2 }, stat: { alignItems: 'center' } });
export default GoleadorCard;
