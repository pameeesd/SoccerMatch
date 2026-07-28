import React from 'react';
import { StyleSheet, ScrollView, Alert, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { MatchCard } from '@/components/composite/MatchCard';
import { Icon } from '@/components/ui/Icon';

import { AvailabilityCard } from '@/components/match/AvailabilityCard';
import { FeatureLockCard } from '@/components/membership/FeatureLockCard';
import { useMatches } from '@/features/matches/hooks/useMatches';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import type { UserMode } from '@/shared/types/capabilities';
import { theme } from '@/theme';

export interface MatchesScreenProps {
  mode?: UserMode;
}

/**
 * MatchesScreen (Partidos) — Descubrimiento y gestión de partidos.
 * Soporta modo 'player' (por defecto) y modo 'guest' (bloqueado con FeatureLockCard).
 */
export function MatchesScreen({ mode = 'player' }: MatchesScreenProps) {
  const router = useRouter();
  const {
    available,
    toggleAvailability,
    scheduledMatches,
    upcomingMatches,
    recruitingMatches,
    isLoading,
    isError,
  } = useMatches();

  const isGuest = mode === 'guest';

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'matches') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  const handleCreateMatch = () => {
    if (isGuest) {
      router.push('/(public)/choose-membership' as any);
      return;
    }
    Alert.alert(
      'Crear Partido',
      'Flujo de creación de partido (Sprint futuro).',
      [{ text: 'Entendido' }]
    );
  };

  const handleJoinMatch = () => {
    if (isGuest) {
      router.push('/(public)/choose-membership' as any);
      return;
    }
    Alert.alert(
      'Unirme al partido',
      'Te has unido al partido de Fútbol 5 en Cancha Maipú.',
      [{ text: 'Excelente' }]
    );
  };

  return (
    <Screen scroll={false}>
      {/* 1. Top Bar */}
      <TopAppBar
        showBack={isGuest}
        title="Partidos"
        onBackPress={isGuest ? () => router.back() : undefined}
        rightActions={
          !isGuest ? (
            <Pressable
              onPress={handleCreateMatch}
              accessibilityRole="button"
              accessibilityLabel="Crear nuevo partido"
              style={styles.topCreateButton}
            >
              <Icon name="plus" size="sm" color={theme.colors.text.inverse} />
            </Pressable>
          ) : undefined
        }
      />

      {/* 2. Área desplazable */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {isGuest ? (
            /* Modo Invitado: Pantalla Bloqueada 1:1 con Figma */
            <FeatureLockCard
              title="Función para miembros"
              description="Regístrate con un plan para crear partidos, unirte y formar tu equipo."
              onJoin={() => router.push('/(public)/choose-membership' as any)}
            />
          ) : (
            /* Modo Jugador: Descubrimiento de partidos completo */
            <>
              <AvailabilityCard available={available} onToggle={toggleAvailability} />

              {isLoading ? (
                <SkeletonCard />
              ) : isError ? (
                <ErrorState />
              ) : (
                <>
                  <View style={styles.section}>
                    <SectionHeader title="Partidos agendados" />
                    <View style={styles.list}>
                      {scheduledMatches.map((m) => (
                        <MatchCard key={m.id} data={m} />
                      ))}
                    </View>
                  </View>

                  <View style={styles.section}>
                    <SectionHeader title="PRÓXIMOS" />
                    <View style={styles.list}>
                      {upcomingMatches.map((m) => (
                        <MatchCard key={m.id} data={m} />
                      ))}
                    </View>
                  </View>

                  <View style={styles.section}>
                    <SectionHeader title="BUSCANDO JUGADORES" />
                    <View style={styles.list}>
                      {recruitingMatches.map((m) => (
                        <MatchCard
                          key={m.id}
                          data={{ ...m, onJoinPress: handleJoinMatch }}
                        />
                      ))}
                    </View>
                  </View>
                </>
              )}
            </>
          )}
        </PageContainer>
      </ScrollView>

      {/* 3. Navegación Inferior Fija */}
      <BottomNavigation activeTab="matches" onChange={handleTabChange} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  topCreateButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    gap: theme.spacing[2],
    marginTop: theme.spacing[3],
  },
  list: {
    gap: theme.spacing[3],
  },
});

export default MatchesScreen;
