import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '@/components/ui';
import { Crest, StarButton, CardRow } from './cardKit';

export function LeagueCard({ name, subtitle, crest, starred, onStarPress, onPress }: {
  name: string; subtitle?: string; crest?: string; starred?: boolean; onStarPress?: () => void; onPress?: () => void;
}) {
  return (
    <CardRow onPress={onPress}>
      <Crest size={36} label={name} uri={crest} />
      <View style={styles.c}>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
        {subtitle ? <Text variant="body.sm" color="muted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      <StarButton starred={starred} onPress={onStarPress} />
    </CardRow>
  );
}
const styles = StyleSheet.create({ c: { flex: 1, gap: 2 } });
export default LeagueCard;
