import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { useSessionStore } from '@/stores/session.store';
import { theme } from '@/theme';

import LogoBall from '../../../assets/brand/logo-ball.svg';
import LogoWordmark from '../../../assets/brand/logo-wordmark.svg';

export function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleRegister = () => {
    // Establece la sesión del nuevo usuario y navega directamente a Home sin volver al Splash
    useSessionStore.getState().setSession({
      token: 'demo-token-register',
      user: {
        id: 'user-new',
        displayName: name || 'Nuevo Jugador',
        email: email || 'usuario@soccermatch.com',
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
                Crea tu cuenta
              </Text>
              <Text variant="body.sm" color="muted">
                Únete y arma tu equipo
              </Text>
            </View>

            {/* Formulario */}
            <View style={styles.form}>
              <Input
                label="Nombre"
                placeholder="Ingresa tu nombre"
                value={name}
                onChangeText={setName}
              />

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

            {/* Términos y Política */}
            <View style={styles.termsContainer}>
              <Checkbox checked={acceptedTerms} onChange={setAcceptedTerms} />
              <Text variant="label.xs" color="muted" style={styles.disclaimer}>
                AL REGISTRARTE ACEPTAS LOS TÉRMINOS Y LA POLÍTICA DE PRIVACIDAD.
              </Text>
            </View>

            {/* Botón Entrar / Registrarse */}
            <Button
              label="Entrar"
              variant="primary"
              size="lg"
              disabled={!acceptedTerms}
              onPress={handleRegister}
              style={styles.submitButton}
            />

            {/* Footer switch a Login */}
            <View style={styles.footerRow}>
              <Text variant="body.sm" color="muted">
                ¿Ya tienes cuenta?
              </Text>
              <Pressable onPress={() => router.replace('/(public)/login' as any)}>
                <Text variant="body.sm" style={styles.linkText}>
                  Inicia sesión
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
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: theme.spacing[2],
  },
  disclaimer: {
    flex: 1,
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 0.3,
  },
  submitButton: {
    marginTop: theme.spacing[4],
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

export default RegisterScreen;
