import React, { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Input, Text, Card } from '@/components/ui';
import { theme } from '@/theme';
import { AUTH_ROUTES } from '@/navigation';
import { authRepository } from '@/features/auth/api/auth.api';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!email.trim()) {
      setError('Por favor ingresa tu correo electrónico.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await authRepository.forgotPassword(email.trim());
      setSent(true);
    } catch (e) {
      setError('No pudimos enviar las instrucciones. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <LogoSoccerMatch />
        <View style={styles.textGroup}>
          <Text variant="headline.lg" style={{ textAlign: 'center' }}>
            Recuperar Contraseña
          </Text>
          <Text variant="body.md" color="secondary" style={{ textAlign: 'center' }}>
            Ingresa tu correo registrado para recibir instrucciones de recuperación
          </Text>
        </View>
      </View>

      {sent ? (
        <Card style={styles.successCard}>
          <Text variant="headline.sm" style={{ color: theme.colors.brand.primary, textAlign: 'center' }}>
            ¡Instrucciones enviadas!
          </Text>
          <Text variant="body.sm" color="secondary" style={{ textAlign: 'center' }}>
            Hemos enviado un enlace de recuperación a <Text variant="body.sm" style={{ fontFamily: theme.fonts.bold }}>{email}</Text>. Revisa tu bandeja de entrada.
          </Text>
          <Button
            label="Volver al inicio de sesión"
            variant="secondary"
            block
            onPress={() => router.push(AUTH_ROUTES.LOGIN as never)}
          />
        </Card>
      ) : (
        <View style={styles.form}>
          <Input
            label="Correo electrónico"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="tu@correo.cl"
          />

          {error ? (
            <Text variant="body.sm" style={{ color: theme.colors.semantic.danger }}>
              {error}
            </Text>
          ) : null}

          <Button
            label="Enviar instrucciones"
            variant="primary"
            block
            loading={loading}
            onPress={handleSubmit}
          />
        </View>
      )}

      <View style={styles.footer}>
        <Pressable onPress={() => router.push(AUTH_ROUTES.LOGIN as never)}>
          <Text variant="body.sm" color="muted">
            ¿Recordaste tu contraseña?{' '}
            <Text variant="body.sm" style={{ color: theme.colors.brand.primary, fontFamily: theme.fonts.medium }}>
              Inicia sesión
            </Text>
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: theme.spacing[6],
    gap: theme.spacing[6],
  },
  header: {
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  textGroup: {
    alignItems: 'center',
    gap: theme.spacing[1],
  },
  form: {
    gap: theme.spacing[4],
  },
  successCard: {
    gap: theme.spacing[4],
    padding: theme.spacing[6],
    backgroundColor: 'rgba(7, 187, 101, 0.08)',
    borderColor: theme.colors.brand.primary,
  },
  footer: {
    alignItems: 'center',
    marginTop: theme.spacing[2],
  },
});
