import { useWindowDimensions } from 'react-native';

/**
 * useResponsive — capa 2 del spec responsivo: tres CLASES de tamaño, no
 * dispositivos puntuales. Diseño base a 390dp.
 *   Compact  < 360
 *   Regular  360–430
 *   Expanded > 430
 */
export type SizeClass = 'compact' | 'regular' | 'expanded';

export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const sizeClass: SizeClass = width < 360 ? 'compact' : width > 430 ? 'expanded' : 'regular';
  return {
    width,
    height,
    sizeClass,
    isCompact: sizeClass === 'compact',
    isRegular: sizeClass === 'regular',
    isExpanded: sizeClass === 'expanded',
  };
}
