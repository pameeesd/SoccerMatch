import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { Text } from '@/components/ui/Text';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { theme } from '@/theme';

import LogoBall from '../../../assets/brand/logo-ball.svg';
import LogoWordmark from '../../../assets/brand/logo-wordmark.svg';

export function LoginScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Redirigir a la pantalla de Elección de Plan
    router.push('/(public)/choose-membership' as any);
  };

  return (
    <Screen scroll={false}>
      <TopAppBar showBack onBackPress={() => router.back()} />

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
            {/* Branding Oficial de SoccerMatch (SVGs) */}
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
            <Text variant="label.xs" color="muted" style={styles.disclaimer}>
              Al registrarte aceptas los Términos y la Política de Privacidad.
            </Text>

            {/* Botón Entrar */}
            <Button
              label="Entrar"
              variant="primary"
              size="lg"
              onPress={handleLogin}
              style={styles.submitButton}
            />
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
  disclaimer: {
    fontSize: 11,
    lineHeight: 16,
    marginTop: theme.spacing[1],
  },
  submitButton: {
    marginTop: theme.spacing[4],
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
});

export default LoginScreen;
