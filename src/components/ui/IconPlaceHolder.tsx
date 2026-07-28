import React from 'react';
import { View } from 'react-native';
import { theme } from '@/theme';

/**
 * IconPlaceHolder — Tier 1. Espejo del componente Figma `IconPlaceHolder`
 * (DS, 735:6): cuadro redondeado de 16px en text.secondary, usado como marcador
 * en los slots de icono (Button/Input/Chip). En código real se reemplaza por
 * <Icon/>; existe para paridad 1:1 con la librería.
 */
export function IconPlaceHolder({ size = 16, color = theme.colors.text.secondary }: { size?: number; color?: string }) {
  return <View style={{ width: size, height: size, borderRadius: theme.radius.sm, backgroundColor: color }} />;
}
export default IconPlaceHolder;
