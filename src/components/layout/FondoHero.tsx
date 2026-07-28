import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { theme } from '@/theme';

/**
 * FondoHero
 * -------------------------------------------------------------------------
 * Fondo radial-hero de la app. Decisión registrada: se usa un PNG raster
 * exportado de Figma (NO se recrea el glow con Skia) por fidelidad y simpleza.
 *
 * Va envolviendo el árbol de navegación en `app/_layout.tsx`, de modo que el
 * fondo es ÚNICO y edge-to-edge para toda la app (capa 5 del spec responsivo:
 * "fondos edge-to-edge por debajo; safe areas explícitas por pantalla").
 *
 * Las safe areas NO se manejan acá: cada pantalla usa <Screen> (o useSafeArea)
 * para su padding. Así el glow pasa por detrás del notch / dynamic island.
 *
 * Reemplazar `fondo-hero.png` por el export definitivo @3x (~1080–1290px de
 * ancho). El `base` (canvas dark) queda debajo por si el PNG tiene transparencia.
 */
export function FondoHero({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.base}>
      <ImageBackground
        source={require('../../../assets/images/fondo-hero.png')}
        style={styles.fill}
        resizeMode="cover"
      >
        {children}
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  fill: { flex: 1 },
});

export default FondoHero;
