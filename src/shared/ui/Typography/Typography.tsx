import React from 'react';
import { type TextProps as RNTextProps } from 'react-native';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'bodySm'
  | 'caption'
  | 'label';

type Props = RNTextProps & {
  variant?: TypographyVariant;
  color?: keyof typeof theme.colors.text;
  children: React.ReactNode;
};

const VARIANT_MAP = {
  display: 'display.lg',
  h1: 'headline.lg',
  h2: 'headline.md',
  h3: 'headline.sm',
  body: 'body.md',
  bodySm: 'body.sm',
  caption: 'label.sm',
  label: 'label.md',
} as const;

/**
 * Typography — Componente de alto nivel para títulos y jerarquía de texto semántica.
 */
export function Typography({
  variant = 'body',
  color = 'primary',
  style,
  children,
  ...rest
}: Props) {
  const mappedVariant = VARIANT_MAP[variant];
  return (
    <Text variant={mappedVariant} color={color} style={style} {...rest}>
      {children}
    </Text>
  );
}

export default Typography;
