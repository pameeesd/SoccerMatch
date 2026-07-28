import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';
import { Crest, StarButton, CardRow } from './cardKit';

export function EntrenadorCard({ name, label = 'ENTRENADOR DEL EQUIPO', crest, starred, onStarPress, onPress }: {
  name: string; label?: string; crest?: string; starred?: boolean; onStarPress?: () => void; onPress?: () => void;
}) {
  return (
    <CardRow onPress={onPress}>
      <Crest size={36} label={name} uri={crest} borderColor={theme.colors.brand.primary} />
      <View style={styles.c}>
        <Text variant="label.xs" style={{ color: theme.colors.brand.primary }}>{label}</Text>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
      </View>
      <StarButton starred={starred} onPress={onStarPress} />
    </CardRow>
  );
}
const styles = StyleSheet.create({ c: { flex: 1, gap: 2 } });
export default EntrenadorCard;
