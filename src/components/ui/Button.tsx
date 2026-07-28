import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type ViewStyle,
} from 'react-native';
import { theme } from '@/theme';
import { Text } from './Text';

type Hierarchy = 'primary' | 'secondary' | 'tertiary' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';
type Shape = 'pill' | 'rect';

type Props = Omit<PressableProps, 'style'> & {
  label: string;
  /** Jerarquía visual. Espejo de la prop `hierarchy` del componente Figma. */
  variant?: Hierarchy;
  /** Tamaño. Solo cambia alto + padding horizontal; el texto es label.md siempre. */
  size?: Size;
  /** Forma. `pill` = radio completo (default del DS), `rect` = radio md (12). */
  shape?: Shape;
  loading?: boolean;
  disabled?: boolean;
  /** Ocupa el ancho disponible (extra de layout; el DS es hug-content). */
  block?: boolean;
  /** Slots de icono (16px). Equivalen a iconLeft / iconRight del DS. */
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  style?: ViewStyle;
};

/**
 * Button — Tier 1
 * -------------------------------------------------------------------------
 * Espejo 1:1 del componente Figma `Button` (DS, nodo 742:1445), página
 * "primitivos (tier 1)". Matriz = 5 jerarquías × 3 tamaños × 2 formas = 30
 * variantes; Loading y Disabled son booleanos (no variantes nuevas).
 *
 * Fidelidad a la librería:
 *  - Tamaños sm/md/lg → alto 32/40/48, padding-x 12/16/20.
 *  - Texto: label.md (Inter Semi Bold 14/20, sin mayúsculas) en TODOS los tamaños.
 *  - Secondary y Tertiary usan fondo BLANCO con texto/borde brand (así está en el
 *    DS — fill blanco crudo, no token). Ghost usa bg/surface-raised.
 *  - Disabled = scrim oscuro #1A1D1C @ 50% por encima (no opacity).
 *  - Loading = spinner + label (el label permanece visible).
 *
 * Pendiente DS: el botón de Login (11:16) usa otro componente y migra a este
 * primitivo más adelante. Los estados :pressed no están definidos en el DS
 * (son interacción) — acá se resuelven con un leve atenuado.
 */
export function Button({
  label,
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  loading = false,
  disabled = false,
  block = false,
  leading,
  trailing,
  style,
  ...rest
}: Props) {
  const isOff = disabled || loading;
  const h = HIERARCHY[variant];
  const s = SIZE[size];
  const radius = shape === 'pill' ? theme.radius.pill : theme.radius.md;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isOff, busy: loading }}
      disabled={isOff}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        { height: s.height, paddingHorizontal: s.px, borderRadius: radius },
        { backgroundColor: h.bg },
        h.border ? { borderWidth: 1.5, borderColor: h.border } : null,
        block && styles.block,
        pressed && !isOff && styles.pressed,
        style,
      ]}
      {...rest}
    >
      <View style={styles.row}>
        {loading ? <ActivityIndicator size="small" color={h.fg} /> : null}
        {leading}
        <Text variant="label.md" style={{ color: h.fg }}>
          {label}
        </Text>
        {trailing}
      </View>

      {disabled ? (
        <View
          pointerEvents="none"
          style={[
            styles.overlay,
            { borderRadius: radius },
            // Secondary tiene borde 1.5; el scrim lo cubre extendiéndose -1.5.
            h.border ? styles.overlayInsetBorder : null,
          ]}
        />
      ) : null}
    </Pressable>
  );
}

/** Fondo / texto / borde por jerarquía (valores del DS). */
const HIERARCHY: Record<Hierarchy, { bg: string; fg: string; border?: string }> = {
  primary: { bg: theme.colors.brand.primary, fg: theme.colors.text.primary },
  secondary: { bg: '#FFFFFF', fg: theme.colors.brand.primary, border: theme.colors.border.brand },
  tertiary: { bg: '#FFFFFF', fg: theme.colors.brand.primary },
  danger: { bg: theme.colors.semantic.danger, fg: theme.colors.text.primary },
  ghost: { bg: theme.colors.bg.surfaceRaised, fg: theme.colors.text.primary },
};

/** Alto + padding horizontal por tamaño (el DS NO cambia el tamaño del texto). */
const SIZE: Record<Size, { height: number; px: number }> = {
  sm: { height: 32, px: theme.spacing[3] }, // 12
  md: { height: 40, px: theme.spacing[4] }, // 16
  lg: { height: 48, px: theme.spacing[5] }, // 20
};

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: theme.spacing[2] },
  block: { alignSelf: 'stretch' },
  pressed: { opacity: 0.9 },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26,29,28,0.5)', // bg/canvas #1A1D1C @ 50%
  },
  overlayInsetBorder: { top: -1.5, left: -1.5, right: -1.5, bottom: -1.5 },
});

export default Button;
