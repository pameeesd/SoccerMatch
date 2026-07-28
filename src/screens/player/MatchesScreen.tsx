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
import { useMatches } from '@/features/matches/hooks/useMatches';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import { theme } from '@/theme';

/**
 * MatchesScreen (Jugador / Partidos) — Descubrimiento y gestión de partidos.
 * Composición visual 1:1 con la captura de Figma.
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

  const handleJoinMatch = () => {
    Alert.alert(
      'Unirme al partido',
      'Te has unido al partido de Fútbol 5 en Cancha Maipú.',
      [{ text: 'Excelente' }]
    );
  };

  return (
    <Screen scroll={false}>
      {/* 1. Top Bar con Título "Partidos" y Botón verde "+" arriba a la derecha (1:1 Figma) */}
      <TopAppBar
        title="Partidos"
        rightActions={
          <Pressable
            onPress={handleCreateMatch}
            accessibilityRole="button"
            accessibilityLabel="Crear nuevo partido"
            style={styles.topCreateButton}
          >
            <Icon name="plus" size="sm" color={theme.colors.text.inverse} />
          </Pressable>
        }
      />

      {/* 2. Área desplazable de partidos */}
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
              {/* Partidos Agendados */}
              <View style={styles.section}>
                <SectionHeader title="Partidos agendados" />
                <View style={styles.list}>
                  {scheduledMatches.map((m) => (
                    <MatchCard key={m.id} data={m} />
                  ))}
                </View>
              </View>

              {/* PRÓXIMOS */}
              <View style={styles.section}>
                <SectionHeader title="PRÓXIMOS" />
                <View style={styles.list}>
                  {upcomingMatches.map((m) => (
                    <MatchCard key={m.id} data={m} />
                  ))}
                </View>
              </View>

              {/* BUSCANDO JUGADORES */}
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
