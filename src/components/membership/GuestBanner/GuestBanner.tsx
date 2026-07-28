import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface GuestBannerProps {
  message?: string;
  onPress?: () => void;
}

/**
 * GuestBanner — Pequeño banner informativo superior para usuarios en modo invitado.
 */
export function GuestBanner({
  message = 'Estás usando SoccerMatch como invitado',
  onPress,
}: GuestBannerProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      <View style={styles.banner}>
        <View style={styles.content}>
          <Icon name="info-circle" size="xs" color={theme.colors.brand.primary} />
          <Text variant="body.sm" style={styles.text} numberOfLines={1}>
            {message}
          </Text>
        </View>
        <Icon name="chevron-right" size="xs" color={theme.colors.text.muted} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(25, 226, 140, 0.08)',
    borderBottomWidth: 1,
    borderColor: 'rgba(25, 226, 140, 0.2)',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    flex: 1,
  },
  text: {
    color: theme.colors.brand.primary,
    fontWeight: '600',
  },
});

export default GuestBanner;
