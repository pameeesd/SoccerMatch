import React from 'react';
import { Image, Pressable, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text, Icon } from '@/components/ui';

const initialsOf = (s: string) =>
  s.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('') || '?';

export function Crest({ size, label, uri, borderColor = theme.colors.border.default }: {
  size: number; label?: string; uri?: string; borderColor?: string;
}) {
  return (
    <View style={[kit.crest, { width: size, height: size, borderRadius: size / 2, borderColor }]}>
      {uri ? (
        <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <Text style={[kit.crestTxt, { fontSize: Math.round(size * 0.32) }]}>{initialsOf(label || '')}</Text>
      )}
    </View>
  );
}

export function StarButton({ starred = false, onPress }: { starred?: boolean; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} hitSlop={8} accessibilityRole="button">
      <Icon
        name="star"
        filled={starred} // DS: favorito = relleno brand; sin marcar = contorno muted
        size={22}
        color={starred ? theme.colors.brand.primary : theme.colors.text.muted}
      />
    </Pressable>
  );
}

export function CardRow({ accent, onPress, children }: {
  accent?: string; onPress?: () => void; children: React.ReactNode;
}) {
  return (
    <Pressable onPress={onPress} style={[kit.row, { borderColor: accent ?? theme.colors.border.default }]}>
      {children}
    </Pressable>
  );
}

const kit = StyleSheet.create({
  crest: { backgroundColor: theme.colors.bg.sunken, borderWidth: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  crestTxt: { fontFamily: theme.fonts.bold, color: theme.colors.text.secondary },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3],
    backgroundColor: theme.colors.bg.surface, borderRadius: 14, borderWidth: 1,
    paddingLeft: theme.spacing[3], paddingTop: theme.spacing[3], paddingRight: 14, paddingBottom: theme.spacing[3],
  },
});
