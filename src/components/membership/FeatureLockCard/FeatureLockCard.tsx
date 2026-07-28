import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Text } from '@/components/ui/Text';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { MembershipCard } from '../MembershipCard/MembershipCard';
import { theme } from '@/theme';

export interface FeatureLockCardProps {
  title?: string;
  description: string;
  buttonText?: string;
  onJoin?: () => void;
}

/**
 * FeatureLockCard — Componente de bloqueo de función para usuarios invitados.
 * Muestra el aviso de función para miembros, resumen de planes desbloqueables y el botón "Únete".
 */
export function FeatureLockCard({
  title = 'Función para miembros',
  description,
  buttonText = 'Únete',
  onJoin,
}: FeatureLockCardProps) {
  return (
    <View style={styles.container}>
      {/* 1. Tarjeta principal de aviso de bloqueo */}
      <Card level="surface" style={styles.topCard}>
        <View style={styles.lockIconCircle}>
          <Icon name="lock" size="md" color={theme.colors.brand.primary} />
        </View>

        <Text variant="headline.sm" style={styles.title}>
          {title}
        </Text>

        <Text variant="body.sm" color="muted" style={styles.description}>
          {description}
        </Text>
      </Card>

      {/* 2. Sección desbloquea más */}
      <View style={styles.unlockSection}>
        <Text variant="label.xs" color="muted" style={styles.unlockHeader}>
          Desbloquea más en SoccerMatch
        </Text>

        <MembershipCard
          icon="ball-football"
          title="Jugador"
          description="Partidos, ranking y FutCard"
          badge="POPULAR"
          onPress={onJoin}
        />

        <MembershipCard
          icon="user"
          title="Entrenador"
          description="Dirige tu equipo"
          onPress={onJoin}
        />
      </View>

      {/* 3. Botón principal de acción */}
      <Button
        label={buttonText}
        variant="primary"
        size="lg"
        onPress={onJoin}
        style={styles.joinButton}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[4],
    marginVertical: theme.spacing[3],
  },
  topCard: {
    alignItems: 'center',
    textAlign: 'center',
    padding: theme.spacing[5],
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    gap: theme.spacing[2],
  },
  lockIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(25, 226, 140, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing[2],
  },
  title: {
    color: theme.colors.text.primary,
    fontWeight: '700',
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    lineHeight: 18,
  },
  unlockSection: {
    gap: theme.spacing[2],
    marginTop: theme.spacing[2],
  },
  unlockHeader: {
    textTransform: 'uppercase',
    paddingHorizontal: theme.spacing[1],
  },
  joinButton: {
    marginTop: theme.spacing[3],
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
});

export default FeatureLockCard;
