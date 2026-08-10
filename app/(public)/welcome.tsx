import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button, Text } from '@/components/ui';
import { theme } from '@/theme';

/**
 * WelcomeScreen (app/(public)/welcome.tsx)
 * Portada de bienvenida oficial de SoccerMatch 1:1 con Figma.
 * Contiene únicamente las acciones "Iniciar sesión" y "Crear cuenta".
 */
export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Screen scroll={false}>
      <PageContainer
        style={[
          styles.container,
          { paddingTop: insets.top + theme.spacing[8], paddingBottom: insets.bottom + theme.spacing[6] },
        ]}
      >
        {/* Sección Superior: Branding Oficial */}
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

        {/* Sección Inferior: Botones de Acción */}
        <View style={styles.actions}>
          <Button
            label="Iniciar sesión"
            variant="primary"
            size="lg"
            block
            onPress={() => router.push('/(public)/login' as any)}
            style={styles.primaryButton}
          />

          <Button
            label="Crear cuenta"
            variant="secondary"
            size="lg"
            block
            onPress={() => router.push('/(public)/choose-membership' as any)}
            style={styles.secondaryButton}
          />
        </View>
      </PageContainer>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[6],
  },
  header: {
    alignItems: 'center',
    gap: theme.spacing[6],
    marginTop: theme.spacing[6],
  },
  textGroup: {
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  title: {
    textAlign: 'center',
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  subtitle: {
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
  actions: {
    gap: theme.spacing[4],
    width: '100%',
    marginBottom: theme.spacing[4],
  },
  primaryButton: {
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
  secondaryButton: {
    borderRadius: theme.radius.pill,
  },
});
