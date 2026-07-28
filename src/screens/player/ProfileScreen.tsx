import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { AppBarAction } from '@/components/navigation/TopAppBar/AppBarAction';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';
import { SectionHeader } from '@/components/composite/SectionHeader';

import { PlayerProfileHeader } from '@/components/profile/PlayerProfileHeader';
import { PerformanceChartCard } from '@/components/profile/PerformanceChartCard';
import { StatsGrid } from '@/components/profile/StatsGrid';
import { RecentMatchesSection } from '@/components/profile/RecentMatchesSection';
import { ProfileClubCard } from '@/components/profile/ProfileClubCard';

import { useProfile } from '@/features/profile/hooks/useProfile';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import { theme } from '@/theme';

/**
 * ProfileScreen (Jugador / Perfil) — Pantalla principal de Perfil de Jugador.
 * Composición pura de componentes del Design System conectados a useProfile().
 */
export function ProfileScreen() {
  const router = useRouter();
  const { profile, stats, recentMatches, clan, team, isLoading, isError } = useProfile();

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'profile') return;
    if (tab === 'home') router.replace('/(player)/home' as any);
    if (tab === 'matches') router.replace('/(player)/matches' as any);
    if (tab === 'stats') router.replace('/(player)/stats' as any);
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header con Título, Ícono de Mensaje e Ícono de Ajustes */}
      <TopAppBar
        title="Perfil"
        rightActions={
          <>
            <AppBarAction iconName="message" />
            <AppBarAction
              iconName="gear"
              onPress={() => router.push('/(player)/profile/settings' as any)}
            />
          </>
        }
      />

      {/* 2. Área desplazable de perfil */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Header de Identidad del Jugador */}
          <PlayerProfileHeader
            name={profile.name}
            position={profile.position}
            friends={profile.friends}
            avatar={profile.avatar}
          />

          {/* Gráfico de Evolución de Rendimiento */}
          <PerformanceChartCard title="Evolución" year={2025} month="Enero" />

          {/* Estados de Carga / Error / Stats */}
          {isLoading ? (
            <SkeletonCard />
          ) : isError ? (
            <ErrorState />
          ) : (
            <>
              {/* Grilla de 4 Estadísticas */}
              <StatsGrid stats={stats} />

              {/* Sección Partidos Recientes */}
              <RecentMatchesSection matches={recentMatches} />

              {/* Secciones Mi Clan y Mi Equipo */}
              <SectionHeader title="Mi clan" />
              <ProfileClubCard
                title={clan.title}
                subtitle={clan.subtitle}
                ranking={clan.ranking}
                borderAccent={clan.borderAccent}
              />

              <SectionHeader title="Mi equipo" />
              <ProfileClubCard
                title={team.title}
                subtitle={team.subtitle}
                ranking={team.ranking}
                borderAccent={team.borderAccent}
              />
            </>
          )}
        </PageContainer>
      </ScrollView>

      {/* 3. Navegación Inferior Fija */}
      <BottomNavigation activeTab="profile" onChange={handleTabChange} />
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

export default ProfileScreen;
