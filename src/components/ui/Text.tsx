import React from 'react';
import { Text as RNText, type TextProps as RNTextProps } from 'react-native';
import { theme } from '@/theme';

type Group = keyof typeof theme.typography;
// "display.xl", "body.md", "label.sm", "stat.hero", etc.
type Variant = {
  [G in Group]: `${G}.${Extract<keyof (typeof theme.typography)[G], string>}`;
}[Group];

type ColorToken = keyof typeof theme.colors.text;

type Props = RNTextProps & {
  /** Token tipográfico, ej. "headline.sm" | "body.md" | "stat.hero". Default "body.md". */
  variant?: Variant;
  /** Color de texto por token. Default "primary". */
  color?: ColorToken;
};

/**
 * Text
 * -------------------------------------------------------------------------
 * Único punto de entrada para texto. Mapea 1:1 a los tokens de `theme.typography`
 * y `theme.colors.text`. Evita fontWeight suelto (el peso va horneado en la
 * familia Inter; ver theme.ts). Usar SIEMPRE este componente, no <Text> pelado.
 */
export function Text({ variant = 'body.md', color = 'primary', style, ...rest }: Props) {
  const [group, key] = variant.split('.') as [Group, string];
  // @ts-expect-error índice dinámico validado por el tipo Variant
  const typeStyle = theme.typography[group][key];

  return (
    <RNText
      style={[typeStyle, { color: theme.colors.text[color] }, style]}
      {...rest}
    />
  );
}

export default Text;
