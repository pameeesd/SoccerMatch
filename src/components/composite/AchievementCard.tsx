import React from 'react';
import { View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text, Icon, type IconName } from '@/components/ui';

type Rarity = 'common' | 'uncommon' | 'rare' | 'legendary';
const RARITY: Record<Rarity, string> = {
  common: theme.colors.brand.primary,
  uncommon: theme.colors.semantic.info,
  rare: '#A855F7',
  legendary: theme.colors.semantic.warning,
};
const RARITY_LABEL: Record<Rarity, string> = { common: 'COMÚN', uncommon: 'POCO COMÚN', rare: 'RARO', legendary: 'LEGENDARIO' };

export function AchievementCard({ title, description, rarity = 'common', progress = 0, rarityLabel, icon = 'medal' }: {
  title: string; description?: string; rarity?: Rarity; progress?: number; rarityLabel?: string; icon?: IconName;
}) {
  const color = RARITY[rarity];
  const pct = Math.max(0, Math.min(1, progress));
  return (
    <View style={[styles.card, { borderColor: color }]}>
      <View style={styles.top}>
        <View style={styles.iconCircle}><Icon name={icon} size={22} color={color} /></View>
        <View style={styles.c}>
          <Text variant="body.mdStrong" numberOfLines={1}>{title}</Text>
          {description ? <Text variant="body.sm" color="muted" numberOfLines={1}>{description}</Text> : null}
        </View>
        <Text variant="label.sm" style={{ color, fontSize: 10 }}>{rarityLabel ?? RARITY_LABEL[rarity]}</Text>
      </View>
      <View style={styles.track}><View style={[styles.fill, { width: `${pct * 100}%`, backgroundColor: color }]} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: theme.colors.bg.surface, borderRadius: 14, borderWidth: 1.5, padding: 14, gap: 12 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.bg.sunken, alignItems: 'center', justifyContent: 'center' },
  c: { flex: 1, gap: 2 },
  track: { height: 6, borderRadius: 3, backgroundColor: theme.colors.bg.sunken, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
});
export default AchievementCard;
