import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export interface MatchTimelineItemProps {
  minute: string;
  type?: 'goal' | 'card' | 'foul';
  description: string;
  emoji?: string;
  showDivider?: boolean;
}

/**
 * MatchTimelineItem — Ítem individual en la cronología de eventos de un partido en vivo.
 */
export function MatchTimelineItem({
  minute,
  description,
  emoji = '⚽',
  showDivider = true,
}: MatchTimelineItemProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        <Text variant="label.xs" color="muted" style={styles.minute}>
          {minute}
        </Text>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text variant="body.sm" style={styles.description} numberOfLines={1}>
          {description}
        </Text>
      </View>

      {showDivider ? <View style={styles.divider} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    gap: theme.spacing[3],
  },
  minute: {
    width: 28,
    fontWeight: '700',
    color: theme.colors.text.muted,
  },
  emoji: {
    fontSize: 14,
  },
  description: {
    color: theme.colors.text.primary,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.border.subtle,
    marginLeft: theme.spacing[4] + 28 + theme.spacing[3],
  },
});

export default MatchTimelineItem;
