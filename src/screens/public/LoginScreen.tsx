import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useSessionStore } from '@/stores/session.store';
import { theme } from '@/theme';

import LogoBall from '../../../assets/brand/logo-ball.svg';
import LogoWordmark from '../../../assets/brand/logo-wordmark.svg';

/**
 * LoginScreen (Inicia sesión)
 * Pantalla dedicada a la autenticación de usuarios existentes 1:1 con Figma.
 */
export function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Iniciar sesión y dirigir directamente al home según rol sin pantalla splash intermedia
    useSessionStore.getState().setSession({
      token: 'demo-token-login',
      user: {
        id: 'user-1',
        displayName: 'Pamela Salas',
        email: email || 'pamela@soccermatch.com',
      },
      role: 'jugador',
    });

    router.replace('/(player)/home' as any);
  };

  return (
    <Screen scroll={false}>
      <TopAppBar leftAction="back" rightActions={[]} onBackPress={() => router.back()} />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <PageContainer style={styles.container}>
            {/* Branding Oficial de SoccerMatch */}
            <View style={styles.logoWrap}>
              <LogoBall width={80} height={80} />
              <LogoWordmark width={140} height={32} />
            </View>

            {/* Títulos */}
            <View style={styles.headerText}>
              <Text variant="display.md" style={styles.title}>
                Inicia sesión
              </Text>
              <Text variant="body.sm" color="muted">
                Ingresa tus datos para continuar
              </Text>
            </View>

            {/* Formulario */}
            <View style={styles.form}>
              <Input
                label="Correo electrónico"
                placeholder="ej: hola@gmail.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Input
                label="Contraseña"
                placeholder="••••••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {/* Botón Iniciar Sesión */}
            <Button
              label="Iniciar sesión"
              variant="primary"
              size="lg"
              onPress={handleLogin}
              style={styles.submitButton}
            />

            {/* Enlace a Registro */}
            <View style={styles.footerRow}>
              <Text variant="body.sm" color="muted">
                ¿No tienes cuenta?
              </Text>
              <Pressable onPress={() => router.push('/(public)/choose-membership' as any)}>
                <Text variant="body.sm" style={styles.linkText}>
                  Regístrate
                </Text>
              </Pressable>
            </View>
          </PageContainer>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  container: {
    paddingTop: theme.spacing[4],
    gap: theme.spacing[4],
  },
  logoWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing[2],
    gap: theme.spacing[2],
  },
  headerText: {
    gap: 4,
  },
  title: {
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  form: {
    gap: theme.spacing[4],
    marginTop: theme.spacing[2],
  },
  submitButton: {
    marginTop: theme.spacing[6],
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: theme.spacing[4],
  },
  linkText: {
    color: theme.colors.brand.primary,
    fontWeight: '700',
  },
});

export default LoginScreen;
