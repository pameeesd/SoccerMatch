import { useEffect } from 'react';
import { Redirect, Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';
import { Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { Oswald_500Medium, Oswald_600SemiBold, Oswald_700Bold } from '@expo-google-fonts/oswald';

import { AppProviders, ErrorBoundary } from '@/providers';
import { FondoHero } from '@/components/layout';
import { useSession, useAuthBridge } from '@/hooks';
import { useAuthStore } from '@/stores/useAuthStore';
import { roleToRoute } from '@/navigation/roleToRoute';

SplashScreen.preventAutoHideAsync();

/**
 * Layout raíz de la app.
 * - Carga las fuentes Inter (pesos horneados en la familia; ver theme.ts).
 * - Mantiene el splash nativo hasta que fuentes + sesión estén listas.
 * - Envuelve TODO en AppProviders y en el FondoHero (fondo único edge-to-edge).
 * - El Stack expone los 4 shells como grupos; cada uno define su navegación.
 */
function RootNavigator() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    // Marca (logo wordmark)
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    // FutCard (carta FUT)
    Oswald_500Medium,
    Oswald_600SemiBold,
    Oswald_700Bold,
  });
  const { hydrated } = useSession();
  const ready = fontsLoaded && hydrated;

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <FondoHero>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          // fondo transparente para que el FondoHero quede visible bajo cada pantalla
          contentStyle: { backgroundColor: 'transparent' },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="ds" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(player)" />
        <Stack.Screen name="(coach)" />
        <Stack.Screen name="(venue)" />
        <Stack.Screen name="(organization)" />
      </Stack>
    </FondoHero>
  );
}

/**
 * Guard de sesión. Redirige según el estado de auth:
 * - Permite mostrar la pantalla inicial "/" (index / SplashScreen) sin bloquear la animación.
 * - Una vez fuera de la pantalla inicial, protege rutas privadas:
 *   - no autenticado fuera de (auth) -> login
 *   - autenticado dentro de (auth)   -> shell del rol activo
 */
function Guard({ children }: { children: React.ReactNode }) {
  useAuthBridge(); // sincroniza useAuthStore con la sesión real (useSessionStore)
  const status = useAuthStore((s) => s.status);
  const { activeRole } = useSession();
  const segments = useSegments();
  const currentSegment = segments[0] as string | undefined;

  const isInitialRoute = !currentSegment || currentSegment === 'index';
  const inAuth = currentSegment === '(auth)';
  const isDsRoute = currentSegment === 'ds';

  // No redirigir durante la pantalla inicial (Splash animado) ni en catálogo de DS
  if (isInitialRoute || isDsRoute) {
    return <>{children}</>;
  }

  if (status === 'unauthenticated' && !inAuth) {
    return <Redirect href="/(auth)/login" />;
  }

  if (status === 'authenticated' && inAuth) {
    const targetRoute = roleToRoute[activeRole] ?? '/(player)/home';
    return <Redirect href={targetRoute as any} />;
  }

  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <AppProviders>
        <Guard>
          <RootNavigator />
        </Guard>
      </AppProviders>
    </ErrorBoundary>
  );
}
