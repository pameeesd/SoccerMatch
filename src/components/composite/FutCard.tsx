import React from 'react';
import { View, Image, StyleSheet, type ImageSourcePropType } from 'react-native';
import { theme } from '@/theme';
import { Text, InlineSvg } from '@/components/ui';
import { futcardFrameXml } from './futcardFrame';

/**
 * FutCard — Tier 2. Espejo del componente Figma `futcard` (DS, 1111:129).
 * -------------------------------------------------------------------------
 * El marco (escudo biselado verde + glow + balón + etiquetas de stats + "DEL")
 * es VECTORIAL: vive en `assets/composite/futcard-frame.svg` y se inyecta como
 * `futcardFrameXml`. Sobre él se posicionan los datos dinámicos (overall, nombre,
 * valores de stats, foto, bandera, clan) en coordenadas del viewBox 2481×3508,
 * extraídas 1:1 del SVG del DS.
 *
 * Notas de fidelidad:
 *  - Tipografía del DS = Oswald (cargada en app/_layout.tsx), color dorado #F8E4AC.
 *  - "DEL" (posición) y las etiquetas PJ/GOL/AST/%VIC/NOTA/MVP están horneadas en
 *    el marco (constantes). Para posición dinámica, exportar el marco sin "DEL".
 *  - Las coordenadas de texto son baseline del SVG; el alto de caja se aproxima
 *    (puede requerir ±2-3px de ajuste fino contra el dispositivo).
 */
export type Rarity = keyof typeof theme.colors.rarity; // common uncommon rare legendary

export type FutCardData = {
  name: string;          // "G. SALAZAR"
  position: string;      // "DEL" (hoy horneado en el marco)
  overall: number;       // rating grande 0–99
  photo?: ImageSourcePropType;   // foto recortada (removebg) del jugador
  flag?: ImageSourcePropType;    // bandera del país
  clanLogo?: ImageSourcePropType;
  rarity: Rarity;
  /** 6 stats del DS, orden de columnas (izq · der). */
  stats: { PJ: number; GOL: number; AST: number; VIC: number; NOTA: number; MVP: number };
};

/* viewBox del SVG */
const VB_W = 2481;
const VB_H = 3508;
const GOLD = '#F8E4AC';
const FUT_FONT = theme.fonts.futSemibold; // Oswald SemiBold (fuente del DS)

/* Slots en unidades del viewBox. Texto = (x, baselineY). */
const SLOT = {
  overall: { x: 682, y: 1127, size: 267 },
  name: { x: 844, y: 2128, size: 188 },
  statsL: [
    { x: 695, y: 2373 },
    { x: 701, y: 2546 },
    { x: 701, y: 2725 },
  ],
  statsR: [
    { x: 1412, y: 2365 },
    { x: 1412, y: 2545 },
    { x: 1412, y: 2722 },
  ],
  statSize: 142,
  photo: { x: 972, y: 637, w: 953, hClipTo: 1783 }, // recortada arriba del banner
  flag: { x: 721, y: 1409, w: 208, h: 116 },
  clan: { x: 717, y: 1630, w: 206, h: 206 },
};

export function FutCard({ data, width = 240 }: { data: FutCardData; width?: number }) {
  const s = width / VB_W;            // escala viewBox → px
  const height = VB_H * s;

  // texto posicionado por baseline (aprox: caja desde baseline - size)
  const txt = (x: number, baseline: number, size: number, value: React.ReactNode, anchorRight = false) => (
    <View
      pointerEvents="none"
      style={[
        styles.slot,
        { left: x * s, top: (baseline - size) * s, height: size * s },
        anchorRight && { right: (VB_W - x) * s, left: undefined, alignItems: 'flex-end' },
      ]}
    >
      <Text style={{ fontFamily: FUT_FONT, fontSize: size * s, lineHeight: size * s, color: GOLD }}>
        {value}
      </Text>
    </View>
  );

  const statVals = [data.stats.PJ, data.stats.GOL, data.stats.AST];
  const statValsR = [data.stats.VIC, data.stats.NOTA, data.stats.MVP];

  return (
    <View style={{ width, height }}>
      {/* marco vectorial del DS */}
      <InlineSvg xml={futcardFrameXml} width={width} height={height} />

      {/* foto del jugador (recortada arriba del banner) */}
      {data.photo ? (
        <View
          pointerEvents="none"
          style={[
            styles.photoClip,
            { left: SLOT.photo.x * s, top: SLOT.photo.y * s, width: SLOT.photo.w * s, height: (SLOT.photo.hClipTo - SLOT.photo.y) * s },
          ]}
        >
          <Image source={data.photo} style={styles.fill} resizeMode="cover" />
        </View>
      ) : null}

      {/* bandera + clan */}
      {data.flag ? (
        <Image source={data.flag} resizeMode="contain"
          style={[styles.abs, { left: SLOT.flag.x * s, top: SLOT.flag.y * s, width: SLOT.flag.w * s, height: SLOT.flag.h * s }]} />
      ) : null}
      {data.clanLogo ? (
        <Image source={data.clanLogo} resizeMode="contain"
          style={[styles.abs, { left: SLOT.clan.x * s, top: SLOT.clan.y * s, width: SLOT.clan.w * s, height: SLOT.clan.h * s }]} />
      ) : null}

      {/* overall + nombre + stats */}
      {txt(SLOT.overall.x, SLOT.overall.y, SLOT.overall.size, data.overall)}
      {txt(SLOT.name.x, SLOT.name.y, SLOT.name.size, data.name)}
      {SLOT.statsL.map((p, i) => (
        <React.Fragment key={`l${i}`}>{txt(p.x, p.y, SLOT.statSize, statVals[i])}</React.Fragment>
      ))}
      {SLOT.statsR.map((p, i) => (
        <React.Fragment key={`r${i}`}>{txt(p.x, p.y, SLOT.statSize, statValsR[i])}</React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  slot: { position: 'absolute', justifyContent: 'flex-end' },
  abs: { position: 'absolute' },
  fill: { width: '100%', height: '100%' },
  photoClip: { position: 'absolute', overflow: 'hidden' },
});
export default FutCard;
