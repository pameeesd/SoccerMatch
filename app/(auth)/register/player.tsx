import React, { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Input, Text, Chip, Checkbox } from '@/components/ui';
import { theme } from '@/theme';
import { AUTH_ROUTES } from '@/navigation';
import { authRepository } from '@/features/auth/api/auth.api';
import { useSessionStore } from '@/stores/session.store';
import { roleToRoute } from '@/navigation/roleToRoute';
import type { Role } from '@/types';

const POSITIONS = ['Delantero', 'Mediocampista', 'Defensa', 'Portero'];

export default function RegisterPlayerScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ role?: string }>();
  const isCoach = params.role === 'coach';

  const setSession = useSessionStore((s) => s.setSession);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedPos, setSelectedPos] = useState('Mediocampista');
  const [acceptedTerms, setAcceptedTerms] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !password) {
      setError('Por favor completa todos los campos requeridos.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (!acceptedTerms) {
      setError('Debes aceptar los términos y condiciones para continuar.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await authRepository.register({
        name: name.trim(),
        email: email.trim(),
        password,
        confirmPassword,
      });
      const finalRole: Role = isCoach ? 'entrenador' : res.role;
      setSession({
        token: res.token,
        user: res.user,
        role: finalRole,
      });
      const targetRoute = roleToRoute[finalRole] ?? '/(player)/home';
      router.replace(targetRoute as never);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Ocurrió un error al crear la cuenta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <LogoSoccerMatch />
        <View style={styles.textGroup}>
          <Text variant="headline.lg">
            {isCoach ? 'Registro de Entrenador' : 'Registro de Jugador'}
          </Text>
          <Text variant="body.md" color="secondary">
            {isCoach
              ? 'Crea tu perfil táctico y gestiona tu plantel'
              : 'Crea tu perfil y comienza a medir tus métricas'}
          </Text>
        </View>
      </View>

      <View style={styles.form}>
        <Input
          label="Nombre y Apellido"
          value={name}
          onChangeText={setName}
          placeholder="Ej: Matías Fernández"
        />

        <Input
          label="Correo electrónico"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="tu@correo.cl"
        />

        <Input
          label="Contraseña"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Mínimo 6 caracteres"
        />

        <Input
          label="Confirmar contraseña"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          placeholder="Repite tu contraseña"
        />

        <View style={styles.positionSection}>
          <Text variant="body.sm" style={{ fontFamily: theme.fonts.medium }}>
            Posición habitual en cancha
          </Text>
          <View style={styles.chipRow}>
            {POSITIONS.map((pos) => {
              const active = selectedPos === pos;
              return (
                <Chip
                  key={pos}
                  label={pos}
                  selected={active}
                  onPress={() => setSelectedPos(pos)}
                />
              );
            })}
          </View>
        </View>

        <Pressable
          style={styles.termsRow}
          onPress={() => setAcceptedTerms(!acceptedTerms)}
        >
          <Checkbox checked={acceptedTerms} onChange={setAcceptedTerms} />
          <Text variant="label.sm" color="secondary" style={styles.termsText}>
            Acepto los Términos de Servicio y la Política de Privacidad de SoccerMatch.
          </Text>
        </Pressable>

        {error ? (
          <Text variant="body.sm" style={{ color: theme.colors.semantic.danger }}>
            {error}
          </Text>
        ) : null}

        <Button
          label="Crear cuenta de Jugador"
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
  positionSection: {
    gap: theme.spacing[2],
    marginTop: theme.spacing[1],
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[2],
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
