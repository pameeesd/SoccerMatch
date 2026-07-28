import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { Avatar } from '@/components/ui/Avatar';
import { theme } from '@/theme';

export interface PlayerProfileHeaderProps {
  name: string;
  position: string;
  friends: number;
  avatar?: string;
}

/**
 * PlayerProfileHeader — Encabezado principal con foto, nombre, posición y contador de amigos.
 */
export function PlayerProfileHeader({
  name,
  position,
  friends,
  avatar,
}: PlayerProfileHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text variant="display.md" style={styles.name}>
          {name}
        </Text>
        <Text variant="body.sm" color="muted" style={styles.position}>
          {position}
        </Text>
        <Text variant="body.sm" style={styles.friends}>
          {friends} amigos
        </Text>
      </View>
      <View style={styles.avatarWrap}>
        <Avatar name={name} uri={avatar} size="xl" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    marginBottom: theme.spacing[2],
  },
  info: {
    gap: 4,
    flex: 1,
  },
  name: {
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  position: {
    marginTop: 2,
  },
  friends: {
    color: theme.colors.text.secondary,
    marginTop: 4,
  },
  avatarWrap: {
    marginLeft: theme.spacing[4],
  },
});

export default PlayerProfileHeader;
