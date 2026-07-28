import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Avatar, Text, Pill } from '@/components/ui';

export function FilaAnadir({ name, subtitle, avatar, added = false, addLabel = 'Añadir', addedLabel = 'Amigos', onAction, onPress }: {
  name: string; subtitle?: string; avatar?: string; added?: boolean;
  addLabel?: string; addedLabel?: string; onAction?: () => void; onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <Avatar uri={avatar} name={name} size={44} />
      <View style={styles.c}>
        <Text variant="body.mdStrong" numberOfLines={1}>{name}</Text>
        {subtitle ? <Text variant="body.sm" color="muted" numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      <Pill label={added ? addedLabel : addLabel} variant={added ? 'secondary' : 'primary'} onPress={onAction} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingVertical: theme.spacing[2] },
  c: { flex: 1, gap: 2 },
});
export default FilaAnadir;
