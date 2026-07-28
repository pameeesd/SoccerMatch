import React from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';
import { Icon } from './Icon';

type Size = keyof typeof theme.size.avatar; // xs sm md lg xl → 24/32/40/56/80

/**
 * Avatar — Tier 1. Espejo del componente Figma `Avatar` (DS, 756:1617).
 * Círculo sobre bg/surface-raised. Tamaños xs/sm/md/lg/xl = 24/32/40/56/80.
 * Contenido (del DS): Photo → imagen; PlaceHolder → ícono persona (blanco).
 * Extensión: si se pasa `name` sin `uri`, muestra iniciales en vez del ícono.
 */
export function Avatar({ uri, name = '', size = 'md' }: { uri?: string; name?: string; size?: Size | number }) {
  const d = typeof size === 'number' ? size : theme.size.avatar[size];
  const initials = name.trim().split(/\s+/).slice(0, 2).map((s) => s[0]?.toUpperCase()).join('');

  return (
    <View style={[styles.base, { width: d, height: d, borderRadius: d / 2 }]}>
      {uri ? (
        <Image source={{ uri }} style={{ width: d, height: d, borderRadius: d / 2 }} />
      ) : initials ? (
        <Text
          variant="label.md"
          style={{ fontSize: Math.round(d * 0.4), lineHeight: Math.round(d * 0.4) + 2, color: theme.colors.text.secondary }}
        >
          {initials}
        </Text>
      ) : (
        <Icon name="user" size={Math.round(d * 0.5)} color={theme.colors.text.primary} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: theme.colors.bg.surfaceRaised, // = Ellipse #353A38 del DS
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
});
export default Avatar;
