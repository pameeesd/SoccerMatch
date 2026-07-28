import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Input, Text } from '@/components/ui';
import { theme } from '@/theme';
import { useLogin } from '@/features/auth';

import { AUTH_ROUTES } from '@/navigation';

export default function LoginScreen() {
  const { submit, loading, error } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.logo}>
        <LogoSoccerMatch />
      </View>

      <View style={styles.head}>
        <Text variant="display.md">Inicia sesión</Text>
        <Text variant="body.md" color="secondary">
          Bienvenido de vuelta
        </Text>
      </View>

      <View style={styles.form}>
        <Input
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          placeholder="tu@correo.cl"
        />
        <Input
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="••••••••"
        />
        {error ? (
          <Text variant="body.sm" style={{ color: theme.colors.semantic.danger }}>
            {error}
          </Text>
        ) : null}
        <Button label="Iniciar sesión" block loading={loading} onPress={() => submit(email, password)} />
      </View>

      <View style={styles.footer}>
        <Text variant="body.sm" color="muted">
          ¿No tienes cuenta?{' '}
        </Text>
        <Link href={AUTH_ROUTES.ACCOUNT_TYPE as any} asChild>
          <Pressable accessibilityRole="link">
            <Text variant="body.sm" style={{ color: theme.colors.brand.primary }}>
              Regístrate
            </Text>
          </Pressable>
        </Link>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: theme.spacing[6], paddingTop: theme.spacing[8] },
  logo: { alignItems: 'center', marginBottom: theme.spacing[4] },
  head: { gap: theme.spacing[1] },
  form: { gap: theme.spacing[4] },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
});
