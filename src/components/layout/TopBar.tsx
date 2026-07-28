import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Icon } from '@/components/ui';
import { LogoSoccerMatch } from './LogoSoccerMatch';

export function TopBar({ showMessages = false, onBell, onMessages }: {
  showMessages?: boolean; onBell?: () => void; onMessages?: () => void;
}) {
  return (
    <View style={styles.bar}>
      <LogoSoccerMatch />
      <View style={styles.spacer} />
      {showMessages ? (
        <Pressable onPress={onMessages} hitSlop={8} accessibilityRole="button">
          <Icon name="message" size={22} color={theme.colors.text.primary} />
        </Pressable>
      ) : null}
      <Pressable onPress={onBell} hitSlop={8} accessibilityRole="button">
        <Icon name="bell" size={22} color={theme.colors.text.primary} />
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  bar: { height: 44, flexDirection: 'row', alignItems: 'center', gap: 16, paddingLeft: 24, paddingRight: 16 },
  spacer: { flex: 1 },
});
export default TopBar;
