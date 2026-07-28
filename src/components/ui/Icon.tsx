import React from 'react';
import { Feather } from '@expo/vector-icons';
import { theme } from '@/theme';
import { DS_ICONS } from './dsIcons';
import { InlineSvg } from './InlineSvg';

type Size = keyof typeof theme.size.icon; // xs sm md lg xl

/**
 * Icon — Tier 1. Componente canónico de íconos del DS (página `icons`, 856:1436).
 * Renderiza los ~46 SVG reales del set del DS (estilo Tabler) desde `DS_ICONS`
 * vía react-native-svg (`SvgXml`), recoloreados con la prop `color` (currentColor).
 * Alias → nombre del DS; extras que el DS no cataloga caen a Feather (mismo trazo).
 */
export type IconName =
  | 'home' | 'ball-football' | 'chart-bar' | 'user'
  | 'send' | 'mail' | 'eye' | 'eye-off' | 'lock'
  | 'medal' | 'user-minus' | 'user-plus' | 'ban'
  | 'alert-circle' | 'alert-triangle' | 'info-circle' | 'circle-check' | 'check'
  | 'bell' | 'message' | 'heart'
  | 'dots-horizontal' | 'dots-vertical' | 'chevron-up' | 'chevron-down' | 'x'
  | 'arrow-left' | 'arrow-right' | 'edit' | 'filter' | 'plus' | 'share' | 'search' | 'trash'
  | 'soccer-field' | 'trophy' | 'crown' | 'whistle' | 'clock' | 'calendar' | 'map-pin' | 'star'
  | 'gear' | 'video' | 'call' | 'download'
  // Alias (resuelven a un ícono del DS)
  | 'settings' | 'person' | 'football' | 'bar-chart' | 'stats-chart' | 'alert-circle-outline'
  // Extras que el DS aún no cataloga (Feather; revisar con diseño)
  | 'grid' | 'business' | 'clipboard' | 'chevron-right' | 'chevron-left';

/** alias → nombre del set del DS */
const ALIAS: Record<string, string> = {
  settings: 'gear', person: 'user', football: 'ball-football',
  'bar-chart': 'chart-bar', 'stats-chart': 'chart-bar', 'alert-circle-outline': 'alert-circle',
};
/** extras fuera del DS → glyph Feather */
const EXTRA: Record<string, string> = {
  grid: 'grid', business: 'briefcase', clipboard: 'clipboard',
  'chevron-right': 'chevron-right', 'chevron-left': 'chevron-left',
};

export function Icon({ name, size = 'md', color, filled = false }: {
  name: IconName; size?: Size | number; color?: string; filled?: boolean;
}) {
  const px = typeof size === 'number' ? size : theme.size.icon[size];
  const c = color ?? theme.colors.text.primary;

  // El DS solo trae `star` relleno; para el estado "sin marcar" usamos contorno (Feather).
  if (name === 'star' && !filled) return <Feather name="star" size={px} color={c} />;

  const dsName = ALIAS[name] ?? name;
  const xml = DS_ICONS[dsName];
  if (xml) return <InlineSvg xml={xml} width={px} height={px} color={c} />;

  const ex = EXTRA[name];
  return <Feather name={(ex ?? 'help-circle') as React.ComponentProps<typeof Feather>['name']} size={px} color={c} />;
}
export default Icon;
