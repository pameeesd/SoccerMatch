import React from 'react';
import { Image, Platform } from 'react-native';
import { SvgXml } from 'react-native-svg';

/**
 * InlineSvg — render de un string SVG, compatible con nativo Y web.
 * -------------------------------------------------------------------------
 * Motivo: la build WEB de `react-native-svg` (v15) NO exporta `SvgXml`
 * (solo los primitivos Svg/Path/…), así que `<SvgXml>` es `undefined` en web
 * y truena al renderizar. En web caemos a un <Image> con data-URI del SVG;
 * en iOS/Android usamos `SvgXml` como siempre.
 *
 * `color` reemplaza `currentColor` (los íconos del DS se colorean así). En
 * nativo se pasa como prop `color`; en web se "hornea" dentro del SVG antes
 * de codificarlo, porque un <img> no hereda `currentColor`.
 */
export function InlineSvg({
  xml,
  width,
  height,
  color,
}: {
  xml: string;
  width: number;
  height: number;
  color?: string;
}) {
  if (Platform.OS === 'web') {
    const colored = color ? xml.replace(/currentColor/g, color) : xml;
    const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(colored)}`;
    // `contain` respeta el aspect del viewBox (íconos no cuadrados: dots, chevrons…);
    // así coincide con SvgXml nativo (preserveAspectRatio "meet"). Sin esto, RN-web
    // usa `cover` y recorta los íconos anchos/altos.
    return <Image source={{ uri }} style={{ width, height }} resizeMode="contain" />;
  }
  return <SvgXml xml={xml} width={width} height={height} color={color} />;
}

export default InlineSvg;
