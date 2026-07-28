/**
 * SoccerMatch · Design tokens (theme.ts)
 * -------------------------------------------------------------------------
 * Generado 1:1 desde la colección "soccer match" del Design System (v1.1).
 * Figma sigue siendo la fuente de verdad; este archivo es solo el puente a código.
 * Dark-mode. Valores en puntos lógicos (dp/pt) — densidad la maneja RN.
 *
 * Fuentes (Inter): cargar con @expo-google-fonts/inter + useFonts. Los
 * nombres de familia de abajo coinciden con esa convención; el peso va
 * "horneado" en la familia, por eso NO se setea fontWeight (evita doble
 * bold en Android).
 *
 *   import { useFonts, Inter_400Regular, Inter_500Medium,
 *            Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
 *   const [loaded] = useFonts({ Inter_400Regular, Inter_500Medium,
 *                               Inter_600SemiBold, Inter_700Bold });
 *
 * Uso:
 *   import { theme, typography } from '@/theme';
 *   <View style={{ backgroundColor: theme.colors.bg.surface,
 *                  padding: theme.spacing[4],
 *                  borderRadius: theme.radius.lg }}>
 *     <Text style={[typography.headline.sm, { color: theme.colors.text.primary }]}>
 *       Partido
 *     </Text>
 *   </View>
 */

import type { TextStyle } from 'react-native';

/* ---------------------------------------------------------------- Fonts -- */

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  // Marca (logo SoccerMatch) — Montserrat
  brandSemibold: 'Montserrat_600SemiBold',
  brandBold: 'Montserrat_700Bold',
  // FutCard (carta FUT) — Oswald
  futMedium: 'Oswald_500Medium',
  futSemibold: 'Oswald_600SemiBold',
  futBold: 'Oswald_700Bold',
} as const;

/* --------------------------------------------------------------- Colors -- */
/* Los valores con 8 dígitos llevan alpha (RN soporta #RRGGBBAA). */

export const colors = {
  bg: {
    canvas: '#1A1D1C',
    surface: '#2B2F2E',
    surfaceRaised: '#353A38',
    sunken: '#1F2322',
    input: '#1F2322BF',          // sunken @ 75%
    inputFocused: '#1F2322E6',   // sunken @ 90%
    overlay: '#000000B3',        // negro @ 70% (backdrop de modales/sheets)
  },
  brand: {
    primary: '#07BB65',
    primaryPressed: '#059C55',
    primarySubtle: '#07BB6529',  // primary @ 16%
    accent: '#19E28C',           // reservado para datos EN VIVO (+ glow)
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#B5B8B7',
    muted: '#8A8E8D',
    disabled: '#5C5F5E',
    inverse: '#1A1D1C',          // texto sobre fondos brand/claros
  },
  border: {
    subtle: '#FFFFFF0F',         // blanco @ 6%
    default: '#FFFFFF1F',        // blanco @ 12%
    strong: '#FFFFFF33',         // blanco @ 20%
    brand: '#07BB65',            // realce / selección
  },
  semantic: {
    success: '#07BB65',
    warning: '#F5A623',
    danger: '#D64545',
    info: '#4A9EFF',
  },
  rating: {
    excellent: '#4A9EFF',
    great: '#07BB65',
    good: '#F5A623',
    poor: '#D64545',
  },
  rarity: {
    common: '#07BB65',
    uncommon: '#4A9EFF',
    rare: '#A855F7',
    legendary: '#F5A623',
  },
} as const;

/* -------------------------------------------------------------- Spacing -- */
/* Escala base-4. Las llaves siguen los tokens (0,1,2,3,4,5,6,8,10,12,16). */

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const;

/* --------------------------------------------------------------- Radius -- */

export const radius = {
  none: 0,
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 9999,
} as const;

/* ----------------------------------------------------------------- Size -- */

export const size = {
  icon: { xs: 12, sm: 16, md: 20, lg: 24, xl: 32 },
  avatar: { xs: 24, sm: 32, md: 40, lg: 56, xl: 80 },
} as const;

/* ----------------------------------------------------------- Typography -- */
/* letterSpacing en puntos absolutos (RN no usa em). textTransform donde aplica. */

export const typography = {
  display: {
    xl: { fontFamily: fonts.bold, fontSize: 40, lineHeight: 48, letterSpacing: -0.8 },
    lg: { fontFamily: fonts.bold, fontSize: 32, lineHeight: 40, letterSpacing: -0.64 },
    md: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 36, letterSpacing: -0.28 },
  },
  headline: {
    lg: { fontFamily: fonts.semibold, fontSize: 24, lineHeight: 32, letterSpacing: -0.24 },
    md: { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 28 },
    sm: { fontFamily: fonts.semibold, fontSize: 18, lineHeight: 26 },
  },
  body: {
    lg: { fontFamily: fonts.regular, fontSize: 16, lineHeight: 24 },
    md: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 20 },
    mdStrong: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20 },
    sm: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  },
  label: {
    md: { fontFamily: fonts.semibold, fontSize: 14, lineHeight: 20 },
    sm: { fontFamily: fonts.bold, fontSize: 12, lineHeight: 16, letterSpacing: 0.48, textTransform: 'uppercase' },
    xs: { fontFamily: fonts.bold, fontSize: 11, lineHeight: 14, letterSpacing: 0.55, textTransform: 'uppercase' },
  },
  stat: {
    hero: { fontFamily: fonts.bold, fontSize: 56, lineHeight: 64, letterSpacing: -1.68 },
    lg: { fontFamily: fonts.bold, fontSize: 40, lineHeight: 48, letterSpacing: -0.8 },
    md: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 32, letterSpacing: -0.28 },
    sm: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 20 },
  },
} satisfies Record<string, Record<string, TextStyle>>;

/* ------------------------------------------------------------ Gradients -- */
/* Fondo radial-hero. Se RENDERIZA con react-native-skia (RadialGradient),
 * no es un token de color. Centro/radio en fracciones del lienzo; punto de
 * partida para el POC del Fondo (tarea CR-FE-01 #7), ajústalo contra Figma. */

export const gradients = {
  fondo: {
    center: { x: 0.6, y: 0.42 },   // fracción del ancho/alto
    radius: 0.7,                    // fracción del ancho
    stops: [
      { offset: 0, color: '#07BB65' },
      { offset: 0.5, color: '#07BB6547' }, // ~28%
      { offset: 1, color: '#07BB6500' },   // transparente
    ],
    base: colors.bg.canvas,
  },
} as const;

/* ---------------------------------------------------------------- Theme -- */

export const theme = {
  colors,
  spacing,
  radius,
  size,
  typography,
  gradients,
  fonts,
} as const;

export default theme;

/* ----------------------------------------------------------------- Types - */

export type Theme = typeof theme;
export type Spacing = keyof typeof spacing;
export type Radius = keyof typeof radius;
export type IconSize = keyof typeof size.icon;
export type AvatarSize = keyof typeof size.avatar;
export type TypographyGroup = keyof typeof typography;
