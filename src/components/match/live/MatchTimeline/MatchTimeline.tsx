import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { MatchTimelineItem } from '../MatchTimelineItem/MatchTimelineItem';
import { theme } from '@/theme';

export interface TimelineEventData {
  id: string;
  minute: string;
  description: string;
  emoji?: string;
}

export interface MatchTimelineProps {
  events: TimelineEventData[];
  title?: string;
}

/**
 * MatchTimeline — Lista completa de cronología de eventos durante el partido en vivo.
 */
export function MatchTimeline({
  events,
  title = 'EVENTOS',
}: MatchTimelineProps) {
  return (
    <View style={styles.container}>
      <Text variant="label.xs" color="muted" style={styles.headerTitle}>
        {title}
      </Text>

      <Card level="surface" style={styles.card}>
        {events.map((event, index) => (
          <MatchTimelineItem
            key={event.id}
            minute={event.minute}
            description={event.description}
            emoji={event.emoji}
            showDivider={index < events.length - 1}
          />
        ))}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[2],
    marginVertical: theme.spacing[2],
  },
  headerTitle: {
    textTransform: 'uppercase',
    paddingHorizontal: theme.spacing[1],
  },
  card: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
  },
});

export default MatchTimeline;
