import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text, Icon } from '@/components/ui';

export function AppBar({ title, onBack, right }: {
  title?: string; onBack?: () => void; right?: React.ReactNode;
}) {
  return (
    <View style={styles.bar}>
      <Pressable onPress={onBack} hitSlop={8} accessibilityRole="button">
        <Icon name="arrow-left" size={24} color={theme.colors.text.primary} />
      </Pressable>
      {title ? <Text variant="headline.sm" numberOfLines={1} style={styles.title}>{title}</Text> : <View style={styles.title} />}
      {right ?? null}
    </View>
  );
}
const styles = StyleSheet.create({
  bar: { height: 52, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20 },
  title: { flex: 1 },
});
export default AppBar;
