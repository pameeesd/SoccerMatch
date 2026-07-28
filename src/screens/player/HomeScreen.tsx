import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { SearchHeader } from '@/components/navigation/SearchHeader';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';

import { DateSelector } from '@/components/home/DateSelector';
import { MatchSection } from '@/components/home/MatchSection';
import { NewsSection } from '@/components/home/NewsSection';

import { useHome } from '@/features/home/hooks/useHome';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import { theme } from '@/theme';

/**
 * HomeScreen (Jugador) — Pantalla Home de Jugador.
 * No implementa UI interna; únicamente compone componentes del Design System
 * y consume el hook useHome().
 */
export function HomeScreen() {
  const router = useRouter();
  const { dates, selectedDate, matches, news, isLoading, isError, selectDate } = useHome();

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'home') return;
    if (tab === 'matches') router.replace('/(player)/matches' as any);
    if (tab === 'stats') router.replace('/(player)/stats' as any);
    if (tab === 'profile') router.replace('/(player)/profile' as any);
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header de Jugador con Logo y Acciones */}
      <TopAppBar variant="player" />

      {/* 2. Área desplazable con scroll independiente (BottomBar fija) */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Búsqueda */}
        <SearchHeader placeholder="Busca partidos, jugadores o equipos" />

        {/* Selector de Fechas */}
        <DateSelector dates={dates} selected={selectedDate} onSelect={selectDate} />

        {/* Estados de carga / error / partidos */}
        {isLoading ? (
          <SkeletonCard />
        ) : isError ? (
          <ErrorState />
        ) : (
          <MatchSection title="Partidos de hoy" matches={matches} />
        )}

        {/* Sección Noticias */}
        <NewsSection title="Noticias" items={news} />
      </ScrollView>

      {/* 3. Navegación Inferior Fija */}
      <BottomNavigation activeTab="home" onChange={handleTabChange} />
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

export default HomeScreen;
