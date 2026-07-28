import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Avatar, Text, Icon } from '@/components/ui';

type Presence = 'online' | 'jugando' | 'disponible' | 'offline';
const DOT: Record<Presence, string> = {
  online: theme.colors.brand.primary,
  jugando: theme.colors.semantic.warning,
  disponible: theme.colors.semantic.info,
  offline: theme.colors.text.disabled,
};

export function FilaAmigo({ name, subtitle, avatar, presence = 'offline', onMessage, onMore, onPress }: {
  name: string; subtitle?: string; avatar?: string; presence?: Presence;
  onMessage?: () => void; onMore?: () => void; onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={styles.avatarWrap}>
        <Avatar uri={avatar} name={name} size={44} />
        <View style={[styles.dot, { backgroundColor: DOT[presence] }]} />
      </View>
      <View style={styles.c}>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
        {subtitle ? <Text variant="body.sm" color="muted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      <Pressable onPress={onMessage} hitSlop={8}><Icon name="message" size={22} color={theme.colors.text.primary} /></Pressable>
      <Pressable onPress={onMore} hitSlop={8}><Icon name="dots-horizontal" size={22} color={theme.colors.text.primary} /></Pressable>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: 10 },
  avatarWrap: { width: 44, height: 44 },
  dot: { position: 'absolute', right: 0, bottom: 0, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: '#1A1D1C' },
  c: { flex: 1, gap: 2 },
});
export default FilaAmigo;
