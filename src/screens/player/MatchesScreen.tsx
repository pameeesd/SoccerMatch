import React from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';
import { MatchSection } from '@/components/home/MatchSection';

import { AvailabilityCard } from '@/components/match/AvailabilityCard';
import { CreateMatchFAB } from '@/components/match/CreateMatchFAB';

import { useMatches } from '@/features/matches/hooks/useMatches';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import { theme } from '@/theme';

/**
 * MatchesScreen (Jugador / Partidos) — Descubrimiento y gestión de partidos.
 * Composición pura de componentes reutilizables del Design System.
 */
export function MatchesScreen() {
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

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'matches') return;
    if (tab === 'home') router.replace('/(player)/home' as any);
    if (tab === 'stats') router.replace('/(player)/stats' as any);
    if (tab === 'profile') router.replace('/(player)/profile' as any);
  };

  const handleCreateMatch = () => {
    Alert.alert(
      'Crear Partido',
      'Flujo de creación de partido (Sprint futuro).',
      [{ text: 'Entendido' }]
    );
  };

  return (
    <Screen scroll={false}>
      {/* 1. Top Bar */}
      <TopAppBar title="Partidos" />

      {/* 2. Área desplazable */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Tarjeta de Disponibilidad */}
          <AvailabilityCard available={available} onToggle={toggleAvailability} />

          {/* Estados de Carga / Error / Secciones */}
          {isLoading ? (
            <SkeletonCard />
          ) : isError ? (
            <ErrorState />
          ) : (
            <>
              {/* Partidos Agendados / En Vivo */}
              <MatchSection title="Agendados" matches={scheduledMatches} />

              {/* Partidos Próximos */}
              <MatchSection title="Próximos" matches={upcomingMatches} />

              {/* Partidos Buscando Jugadores */}
              <MatchSection title="Buscando jugadores" matches={recruitingMatches} />
            </>
          )}
        </PageContainer>
      </ScrollView>

      {/* 3. Botón Flotante "+" (Crear Partido) */}
      <CreateMatchFAB onPress={handleCreateMatch} />

      {/* 4. Navegación Inferior Fija */}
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
});

export default MatchesScreen;
