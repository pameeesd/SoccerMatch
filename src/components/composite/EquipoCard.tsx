import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';
import { Crest, CardRow } from './cardKit';

export function EquipoCard({ name, subtitle, crest, rank, onPress }: {
  name: string; subtitle?: string; crest?: string; rank?: string; onPress?: () => void;
}) {
  return (
    <CardRow accent={theme.colors.semantic.info} onPress={onPress}>
      <Crest size={40} label={name} uri={crest} />
      <View style={styles.c}>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
        {subtitle ? <Text variant="body.sm" color="muted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {rank ? <Text variant="body.mdStrong">{rank}</Text> : null}
    </CardRow>
  );
}
const styles = StyleSheet.create({ c: { flex: 1, gap: 2 } });
export default EquipoCard;
