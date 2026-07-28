import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from '@/components/ui';

/** SectionHeader — encabezado de sección con acción opcional ("Ver todo"). */
export function SectionHeader({ title, actionLabel, onAction }: {
  title: string; actionLabel?: string; onAction?: () => void;
}) {
  return (
    <View style={styles.row}>
      <Text variant="headline.sm">{title}</Text>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text variant="label.md" style={{ color: theme.colors.brand.primary }}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: theme.spacing[3] },
});
export default SectionHeader;
