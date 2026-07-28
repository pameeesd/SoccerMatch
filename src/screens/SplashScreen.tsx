import React, { useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSplashNavigation } from '@/animations/splash.animation';
import { SplashBackground } from '@/components/splash/SplashBackground';
import { SplashBall } from '@/components/splash/SplashBall';
import { SplashLogo } from '@/components/splash/SplashLogo';

/**
 * SplashScreen (Componente de Presentación)
 * -------------------------------------------------------------------------
 * No contiene lógica de animación ni temporizadores directos.
 * Únicamente renderiza el árbol visual centrado y delega la navegación a
 * useSplashNavigation.
 */
export function SplashScreen() {
  const router = useRouter();

  const handleNavigate = useCallback(() => {
    router.replace('/guest');
  }, [router]);

  useSplashNavigation(handleNavigate);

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
