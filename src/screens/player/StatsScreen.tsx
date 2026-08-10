import React from 'react';
import { StyleSheet, View, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';
import { SearchHeader } from '@/components/navigation/SearchHeader';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { MatchCard } from '@/components/composite/MatchCard';
import { StatCard } from '@/components/profile/StatCard';
import { PerformanceChartCard } from '@/components/profile/PerformanceChartCard';
import { FeatureLockCard } from '@/components/membership/FeatureLockCard';
import { Text } from '@/components/ui/Text';
import { theme } from '@/theme';

import {
  useStats,
  PodiumHeader,
  LeaderboardTable,
  WinRateRing,
  StreakFlame,
  AchievementCard,
  type StatsTab,
  type AchievementCategory,
} from '@/features/stats';
import type { UserMode } from '@/shared/types/capabilities';

export interface StatsScreenProps {
  mode?: UserMode;
}

/**
 * StatsScreen (Jugador / Estadísticas) — Reconstrucción completa 1:1 con Figma.
 * Soporta las 3 pestañas principales: Ranking, Historial y Logros.
 */
export function StatsScreen({ mode = 'player' }: StatsScreenProps) {
  const router = useRouter();
  const isGuest = mode === 'guest';

  const {
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    scopeFilter,
    setScopeFilter,
    podium,
    rankingUsers,
    historyData,
    recentMatches,
    unlockedAchievements,
    lockedAchievements,
  } = useStats();

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'stats') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  return (
    <Screen scroll={false}>
      {/* Top Bar */}
      <TopAppBar
        leftAction={isGuest ? 'back' : 'none'}
        title="Estadísticas"
        rightActions={[]}
        onBackPress={isGuest ? () => router.back() : undefined}
      />

      {/* Contenido Principal */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer style={styles.container}>
          {isGuest ? (
            /* Modo Invitado: Pantalla Bloqueada con FeatureLockCard */
            <FeatureLockCard
              title="Función para miembros"
              description="Regístrate con un plan para acceder a los rankings, historial de partidos y logros."
              onJoin={() => router.push('/(public)/choose-membership' as any)}
            />
          ) : (
            <>
              {/* Segmented Control de Pestañas (Ranking | Historial | Logros) */}
              <View style={styles.tabBarContainer}>
                {(['ranking', 'historial', 'logros'] as StatsTab[]).map((tab) => {
                  const isActive = activeTab === tab;
                  const label = tab === 'ranking' ? 'Ranking' : tab === 'historial' ? 'Historial' : 'Logros';
                  return (
                    <Pressable
                      key={tab}
                      onPress={() => setActiveTab(tab)}
                      style={[styles.tabButton, isActive && styles.activeTabButton]}
                    >
                      <Text
                        variant="label.sm"
                        style={[styles.tabText, isActive && styles.activeTabText]}
                      >
                        {label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {/* RENDER PESTAÑA 1: RANKING */}
              {activeTab === 'ranking' && (
                <View style={styles.tabContent}>
                  {/* Chips de Alcance (Regional / Mi ciudad / Nacional) */}
                  <View style={styles.chipRow}>
                    <Text variant="label.xs" color="muted" style={styles.scopeLabel}>
                      Últimos 12 meses
                    </Text>
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={styles.chipGroup}
                    >
                      {(['regional', 'ciudad', 'nacional'] as const).map((filter) => {
                        const isActive = scopeFilter === filter;
                        const label = filter === 'regional' ? 'Regional' : filter === 'ciudad' ? 'Mi ciudad' : 'Nacional';
                        return (
                          <Pressable
                            key={filter}
                            onPress={() => setScopeFilter(filter)}
                            style={[styles.chip, isActive && styles.activeChip]}
                          >
                            <Text
                              variant="label.xs"
                              style={[styles.chipText, isActive && styles.activeChipText]}
                            >
                              {label}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </ScrollView>
                  </View>

                  {/* Podio Top 3 (#1, #2, #3) */}
                  <PodiumHeader podium={podium} />

                  {/* Búsqueda */}
                  <SearchHeader
                    placeholder="Buscar jugador"
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                  />

                  {/* Tabla de Ranking */}
                  <LeaderboardTable users={rankingUsers} />
                </View>
              )}

              {/* RENDER PESTAÑA 2: HISTORIAL */}
              {activeTab === 'historial' && (
                <View style={styles.tabContent}>
                  {/* Métricas Principales (JUGADOS / GANADOS) */}
                  <View style={styles.gridRow}>
                    <StatCard
                      value={historyData.matchesPlayed.toString()}
                      label="JUGADOS"
                      icon="grid"
                    />
                    <StatCard
                      value={historyData.matchesWon.toString()}
                      label="GANADOS"
                      icon="ball-football"
                      accent="primary"
                    />
                  </View>

                  {/* Anillo de Win Rate (49%) y Llama de Racha (1) lado a lado */}
                  <View style={styles.ringAndFlameRow}>
                    <WinRateRing winRate={historyData.winRate} />
                    <StreakFlame streak={1} />
                  </View>

                  {/* Gráfico de Evolución Victoria vs Derrota */}
                  <PerformanceChartCard title="Victoria vs Derrota" year={2025} month="Enero" />

                  {/* Lista de Partidos Recientes */}
                  <SectionHeader title="Partidos recientes" />
                  <View style={styles.matchesList}>
                    {recentMatches.map((m) => (
                      <MatchCard key={m.id} data={m} />
                    ))}
                  </View>
                </View>
              )}

              {/* RENDER PESTAÑA 3: LOGROS */}
              {activeTab === 'logros' && (
                <View style={styles.tabContent}>
                  {/* Chips de Categorías de Logros */}
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryChipRow}
                  >
                    {(['todos', 'goles', 'asistencias', 'participacion'] as AchievementCategory[]).map((cat) => {
                      const isActive = selectedCategory === cat;
                      const label = cat === 'todos' ? 'Todos' : cat === 'goles' ? 'Goles' : cat === 'asistencias' ? 'Asistencias' : 'Participación';
                      return (
                        <Pressable
                          key={cat}
                          onPress={() => setSelectedCategory(cat)}
                          style={[styles.categoryChip, isActive && styles.activeCategoryChip]}
                        >
                          <Text
                            variant="label.xs"
                            style={[styles.categoryChipText, isActive && styles.activeCategoryChipText]}
                          >
                            {label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </ScrollView>

                  {/* Sección Logros Obtenidos */}
                  <SectionHeader title="Obtenidos" />
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.cardsRow}
                  >
                    {unlockedAchievements.map((item) => (
                      <AchievementCard key={item.id} achievement={item} />
                    ))}
                  </ScrollView>

                  {/* Sección Por Desbloquear */}
                  <SectionHeader title="Por desbloquear" />
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.cardsRow}
                  >
                    {lockedAchievements.map((item) => (
                      <AchievementCard key={item.id} achievement={item} />
                    ))}
                  </ScrollView>
                </View>
              )}
            </>
          )}
        </PageContainer>
      </ScrollView>

      {/* Navegación Inferior Fija */}
      <BottomNavigation activeTab="stats" onChange={handleTabChange} />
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
  container: {
    paddingTop: theme.spacing[2],
    gap: theme.spacing[4],
  },
  tabBarContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.pill,
    padding: 4,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    paddingVertical: theme.spacing[2],
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.pill,
  },
  activeTabButton: {
    backgroundColor: theme.colors.brand.primary,
  },
  tabText: {
    color: theme.colors.text.muted,
  },
  activeTabText: {
    color: theme.colors.text.inverse,
    fontWeight: '700',
  },
  tabContent: {
    gap: theme.spacing[4],
  },
  chipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: theme.spacing[1],
    gap: theme.spacing[3],
  },
  scopeLabel: {
    fontSize: 10,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
    minWidth: 100,
  },
  chipGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingRight: theme.spacing[4],
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  activeChip: {
    backgroundColor: theme.colors.brand.primary,
    borderColor: theme.colors.brand.primary,
  },
  chipText: {
    color: theme.colors.text.secondary,
    fontSize: 11,
    fontWeight: '500',
  },
  activeChipText: {
    color: theme.colors.text.inverse,
    fontWeight: '700',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[3],
  },
  ringAndFlameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing[3],
    marginVertical: theme.spacing[1],
  },
  matchesList: {
    gap: theme.spacing[3],
  },
  categoryChipRow: {
    gap: theme.spacing[2],
    paddingVertical: theme.spacing[1],
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.bg.surface,
  },
  activeCategoryChip: {
    backgroundColor: theme.colors.brand.primary,
  },
  categoryChipText: {
    color: theme.colors.text.muted,
    fontSize: 11,
  },
  activeCategoryChipText: {
    color: theme.colors.text.inverse,
    fontWeight: '700',
  },
  cardsRow: {
    gap: theme.spacing[3],
    paddingVertical: theme.spacing[1],
  },
});

export default StatsScreen;
