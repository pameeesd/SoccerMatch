import React, { useState } from 'react';
import { TextInput, View, StyleSheet, type TextInputProps } from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  /** Slot de ícono a la izquierda (20px). DS: showIconLeft / iconLeft. */
  leading?: React.ReactNode;
  /** Slot de ícono a la derecha (20px). DS: showIconRight / iconRight (lupa, ojo, etc.). */
  trailing?: React.ReactNode;
};

/**
 * Input — Tier 1. Espejo del componente Figma `Input` (DS, 777:14).
 * Caja: alto 52, padding 16×14, radio md (12), fill bg/input (#1F2322 @75%).
 * Estados (del DS):
 *  - Default / Filled: sin borde.
 *  - Focused: fill @90% + borde brand 1.5.
 *  - Error:   borde danger 1.5 + mensaje debajo.
 *  - Disabled (editable=false): borde border.subtle + texto atenuado.
 * Íconos (del DS): leading / trailing 20px, gap 8 (lupa en Search, ojo en Password).
 * Texto del valor: body/lg (16/24). Fill semitransparente a propósito para que
 * el FondoHero filtre por detrás. El borde se mantiene 1.5 transparente por
 * defecto para no "saltar" al enfocar. Separación label / campo / error = 6.
 */
export function Input({ label, error, leading, trailing, style, editable = true, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  const disabled = editable === false;

  const fill = focused && !disabled ? theme.colors.bg.inputFocused : theme.colors.bg.input;
  const borderColor = error
    ? theme.colors.semantic.danger
    : disabled
    ? theme.colors.border.subtle
    : focused
    ? theme.colors.border.brand
    : 'transparent';

  return (
    <View style={styles.wrap}>
      {label ? (
        <Text variant="label.md" style={{ color: disabled ? theme.colors.text.disabled : theme.colors.text.primary }}>
          {label}
        </Text>
      ) : null}

      <View style={[styles.field, { backgroundColor: fill, borderColor }]}>
        {leading ? <View style={styles.icon}>{leading}</View> : null}

        <TextInput
          editable={editable}
          placeholderTextColor={theme.colors.text.muted}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={[styles.input, disabled && { color: theme.colors.text.disabled }, style]}
          {...rest}
        />

        {trailing ? <View style={styles.icon}>{trailing}</View> : null}
      </View>

      {error ? (
        <Text variant="body.sm" style={{ color: theme.colors.semantic.danger }}>{error}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 }, // gap del DS entre label / campo / error
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2], // 8 (gap ícono ↔ texto del DS)
    height: 52,
    borderRadius: theme.radius.md, // 12
    borderWidth: 1.5,              // constante; color transparente cuando no aplica
    paddingHorizontal: theme.spacing[4], // 16
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 0, // evita el padding vertical implícito de Android
    color: theme.colors.text.primary,
    fontFamily: theme.fonts.regular,
    fontSize: 16, // DS: body/lg 16/24
    lineHeight: 24,
  },
  icon: { width: 20, height: 20, alignItems: 'center', justifyContent: 'center' },
});
export default Input;
