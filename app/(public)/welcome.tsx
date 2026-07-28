import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Text } from '@/components/ui';
import { theme } from '@/theme';
import { AUTH_ROUTES } from '@/navigation';

/**
 * WelcomeScreen (app/(public)/welcome.tsx)
 * -------------------------------------------------------------------------
 * Portada del flujo público y de autenticación de SoccerMatch.
 * Reutiliza estrictamente los componentes visuales y tokens del Design System.
 */
export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <LogoSoccerMatch />
        <View style={styles.textGroup}>
          <Text variant="display.md" style={styles.title}>
            SoccerMatch
          </Text>
          <Text variant="body.md" color="secondary" style={styles.subtitle}>
            Organiza, juega y compite en el fútbol amateur
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          label="Iniciar sesión"
          variant="primary"
          block
          onPress={() => router.push(AUTH_ROUTES.LOGIN as any)}
        />

        <Button
          label="Crear cuenta"
          variant="secondary"
          block
          onPress={() => router.push(AUTH_ROUTES.ACCOUNT_TYPE as any)}
        />

        <Button
          label="Continuar como invitado"
          variant="tertiary"
          block
          onPress={() => router.push(AUTH_ROUTES.LOGIN as any)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[8],
  },
  header: {
    alignItems: 'center',
    gap: theme.spacing[6],
  },
  textGroup: {
    alignItems: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[4],
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  actions: {
    gap: theme.spacing[3],
    width: '100%',
  },
});
