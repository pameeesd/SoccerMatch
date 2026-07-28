import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Text, Card, Icon } from '@/components/ui';
import { theme } from '@/theme';
import { useSessionStore } from '@/stores/session.store';
import { roleToRoute } from '@/navigation/roleToRoute';
import type { Role } from '@/types';

export default function OnboardingScreen() {
  const router = useRouter();
  const activeRole = useSessionStore((s) => s.activeRole) as Role;

  const handleFinish = () => {
    const target = roleToRoute[activeRole] ?? '/(player)/home';
    router.replace(target as never);
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <LogoSoccerMatch />
        <View style={styles.textGroup}>
          <Text variant="display.lg" style={{ textAlign: 'center' }}>
            ¡Bienvenido a SoccerMatch!
          </Text>
          <Text variant="body.md" color="secondary" style={{ textAlign: 'center' }}>
            Tu plataforma de métricas y gestión de fútbol amateur en Chile
          </Text>
        </View>
      </View>

      <View style={styles.steps}>
        <Card style={styles.stepCard}>
          <View style={styles.iconBox}>
            <Icon name="soccer-field" size={24} color={theme.colors.brand.primary} />
          </View>
          <View style={styles.stepText}>
            <Text variant="headline.sm">1. Organiza y Participa</Text>
            <Text variant="body.sm" color="secondary">
              Encuentra partidos cerca de ti o administra tu propio complejo deportivo.
            </Text>
          </View>
        </Card>

        <Card style={styles.stepCard}>
          <View style={styles.iconBox}>
            <Icon name="chart-bar" size={24} color={theme.colors.brand.primary} />
          </View>
          <View style={styles.stepText}>
            <Text variant="headline.sm">2. Mide tus Métricas</Text>
            <Text variant="body.sm" color="secondary">
              Registra goles, asistencias, MVPs y genera tu tarjeta FutCard oficial.
            </Text>
          </View>
        </Card>

        <Card style={styles.stepCard}>
          <View style={styles.iconBox}>
            <Icon name="trophy" size={24} color={theme.colors.brand.primary} />
          </View>
          <View style={styles.stepText}>
            <Text variant="headline.sm">3. Compite en Ligas</Text>
            <Text variant="body.sm" color="secondary">
              Sigue la tabla de posiciones, fixtures y estadísticas en tiempo real.
            </Text>
          </View>
        </Card>
      </View>

      <View style={styles.footer}>
        <Button
          label="Comenzar a explorar"
          variant="primary"
          block
          onPress={handleFinish}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: theme.spacing[6],
    justifyContent: 'space-between',
    gap: theme.spacing[6],
  },
  header: {
    alignItems: 'center',
    gap: theme.spacing[4],
  },
  textGroup: {
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  steps: {
    gap: theme.spacing[3],
  },
  stepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[4],
    padding: theme.spacing[4],
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.md,
    backgroundColor: 'rgba(7, 187, 101, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: {
    flex: 1,
    gap: 2,
  },
  footer: {
    marginTop: theme.spacing[2],
  },
});
