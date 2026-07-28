import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Text } from '@/components/ui/Text';
import { Badge } from '@/components/ui/Badge';
import { theme } from '@/theme';

export interface ProfileSummaryCardProps {
  name: string;
  role: string;
  avatar?: string;
}

/**
 * ProfileSummaryCard — Tarjeta superior reutilizable con avatar, nombre de usuario y badge de rol.
 */
export function ProfileSummaryCard({ name, role, avatar }: ProfileSummaryCardProps) {
  return (
    <Card level="surface" style={styles.card}>
      <View style={styles.left}>
        <Avatar name={name} uri={avatar} size="md" />
        <Text variant="body.mdStrong" style={styles.name}>
          {name}
        </Text>
      </View>
      <Badge label={role.toUpperCase()} tone="brand" />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing[3],
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  name: {
    color: theme.colors.text.primary,
  },
});

export default ProfileSummaryCard;
