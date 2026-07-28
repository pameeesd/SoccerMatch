import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SplashBackground } from '@/components/splash/SplashBackground';
import { SplashBall } from '@/components/splash/SplashBall';
import { SplashLogo } from '@/components/splash/SplashLogo';
import { useSplashNavigation } from '@/features/auth';
import { useSplashAnimation } from '@/animations/splash.animation';

/**
 * SplashScreen (Componente de Presentación)
 * -------------------------------------------------------------------------
 * Responsabilidades:
 * 1. Renderiza las 3 capas del Splash animado de SoccerMatch (estático, pelota, logo).
 * 2. Invoca la animación y delega la navegación al Guard al terminar los 2400ms.
 */
export function SplashScreen() {
  const { navigate } = useSplashNavigation();

  useSplashAnimation(navigate);

  return (
    <View style={styles.container}>
      {/* Capa 1: Fondo estático radial hero */}
      <SplashBackground />

      {/* Capa 2 y 3: Pelota animada y Logo centrados */}
      <View style={styles.centerContent}>
        <SplashBall />
        <View style={styles.logoSpacer}>
          <SplashLogo />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1D1C',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSpacer: {
    marginTop: 20,
  },
});

export default SplashScreen;
