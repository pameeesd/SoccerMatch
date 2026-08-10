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

import { useHome } from '@/features/home';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import type { UserMode } from '@/shared/types/capabilities';
import { theme } from '@/theme';

export interface HomeScreenProps {
  mode?: UserMode;
}

/**
 * HomeScreen — Pantalla Home principal.
 * Soporta modo 'player' (por defecto) y modo 'guest' mediante la prop mode.
 */
export function HomeScreen({ mode = 'player' }: HomeScreenProps) {
  const router = useRouter();
  const { dates, selectedDate, matches, news, isLoading, isError, selectDate } = useHome();
  const isGuest = mode === 'guest';

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'home') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  return (
    <Screen scroll={false}>
      <TopAppBar
        leftAction="logo"
        rightActions={isGuest ? ['notification'] : ['chat', 'notification']}
      />

      {/* 2. Área desplazable con scroll independiente */}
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
