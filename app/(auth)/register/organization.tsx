import React, { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Input, Text, Checkbox } from '@/components/ui';
import { theme } from '@/theme';
import { AUTH_ROUTES } from '@/navigation';
import { authRepository } from '@/features/auth/api/auth.api';
import { useSessionStore } from '@/stores/session.store';
import { roleToRoute } from '@/navigation/roleToRoute';

export default function RegisterOrganizationScreen() {
  const router = useRouter();
  const setSession = useSessionStore((s) => s.setSession);

  const [orgName, setOrgName] = useState('');
  const [leagueType, setLeagueType] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!orgName.trim() || !email.trim() || !password) {
      setError('Por favor completa los campos requeridos.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (!acceptedTerms) {
      setError('Debes aceptar los términos de servicio para continuar.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await authRepository.register({
        name: orgName.trim(),
        email: email.trim(),
        password,
        confirmPassword: password,
      });
      setSession({
        token: res.token,
        user: { ...res.user, displayName: orgName.trim() },
        role: 'organizacion',
      });
      router.replace(roleToRoute['organizacion'] as never);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al registrar la organización.');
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
            Registro de Organización / Liga
          </Text>
          <Text variant="body.md" color="secondary" style={{ textAlign: 'center' }}>
            Administra campeonatos, genera fixtures automáticos y tablas de posiciones
          </Text>
        </View>
      </View>

      <View style={styles.form}>
        <Input
          label="Nombre de la Organización o Liga"
          value={orgName}
          onChangeText={setOrgName}
          placeholder="Ej: Liga Master Santiago"
        />

        <Input
          label="Tipo de torneo o categoría"
          value={leagueType}
          onChangeText={setLeagueType}
          placeholder="Ej: Liga Nocturna Futbolito 7"
        />

        <Input
          label="Correo de contacto corporativo"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="contacto@ligamaster.cl"
        />

        <Input
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Mínimo 6 caracteres"
        />

        <Pressable
          style={styles.termsRow}
          onPress={() => setAcceptedTerms(!acceptedTerms)}
        >
          <Checkbox checked={acceptedTerms} onChange={setAcceptedTerms} />
          <Text variant="label.sm" color="secondary" style={styles.termsText}>
            Acepto los Términos de Servicio y Reglamento de Liga en SoccerMatch.
          </Text>
        </Pressable>

        {error ? (
          <Text variant="body.sm" style={{ color: theme.colors.semantic.danger }}>
            {error}
          </Text>
        ) : null}

        <Button
          label="Registrar Organización"
          variant="primary"
          block
          loading={loading}
          onPress={handleSubmit}
        />
      </View>

      <View style={styles.footer}>
        <Pressable onPress={() => router.push(AUTH_ROUTES.LOGIN as never)}>
          <Text variant="body.sm" color="muted">
            ¿Ya tienes cuenta?{' '}
            <Text variant="body.sm" style={{ color: theme.colors.brand.primary, fontFamily: theme.fonts.medium }}>
              Inicia sesión
            </Text>
          </Text>
        </Pressable>

        <Pressable onPress={() => router.push(AUTH_ROUTES.ACCOUNT_TYPE as never)}>
          <Text variant="label.sm" color="secondary">
            Cambiar tipo de cuenta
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
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: theme.spacing[1],
  },
  termsText: {
    flex: 1,
  },
  footer: {
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: theme.spacing[2],
  },
});
