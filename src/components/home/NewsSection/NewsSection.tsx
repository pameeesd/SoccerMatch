import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { NewsCardCompact } from '../NewsCardCompact/NewsCardCompact';
import type { IconName } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface NewsItem {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
}

export interface NewsSectionProps {
  title: string;
  items: NewsItem[];
  onNewsPress?: (item: NewsItem) => void;
}

/**
 * NewsSection — Sección reutilizable que renderiza título y lista de NewsCardCompact.
 */
export function NewsSection({ title, items, onNewsPress }: NewsSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <View style={styles.container}>
      <SectionHeader title={title} />
      <View style={styles.list}>
        {items.map((item) => (
          <NewsCardCompact
            key={item.id}
            icon={item.icon}
            title={item.title}
            subtitle={item.subtitle}
            onPress={() => onNewsPress?.(item)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing[4],
    gap: theme.spacing[3],
    marginTop: theme.spacing[4],
  },
  list: {
    gap: theme.spacing[3],
  },
});

export default NewsSection;
