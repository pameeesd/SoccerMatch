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
import { FeatureLockCard } from '@/components/membership/FeatureLockCard';

import { useProfile } from '@/features/profile/hooks/useProfile';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { ErrorState } from '@/components/composite/ErrorState';
import type { UserMode } from '@/shared/types/capabilities';
import { theme } from '@/theme';

export interface ProfileScreenProps {
  mode?: UserMode;
}

/**
 * ProfileScreen (Perfil) — Pantalla de Perfil de Jugador.
 * Soporta modo 'player' (por defecto) y modo 'guest' (bloqueado con FeatureLockCard).
 */
export function ProfileScreen({ mode = 'player' }: ProfileScreenProps) {
  const router = useRouter();
  const { profile, stats, recentMatches, clan, team, isLoading, isError } = useProfile();
  const isGuest = mode === 'guest';

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'profile') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header */}
      <TopAppBar
        showBack={isGuest}
        title="Perfil"
        onBackPress={isGuest ? () => router.back() : undefined}
        rightActions={
          !isGuest ? (
            <>
              <AppBarAction iconName="message" />
              <AppBarAction
                iconName="gear"
                onPress={() => router.push('/(player)/profile/settings' as any)}
              />
            </>
          ) : (
            <AppBarAction
              iconName="gear"
              onPress={() => router.push('/(guest)/settings' as any)}
            />
          )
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
              description="Regístrate con un plan para poder personalizar tu perfil."
              onJoin={() => router.push('/(public)/choose-membership' as any)}
            />
          ) : (
            /* Modo Jugador: Perfil completo */
            <>
              <PlayerProfileHeader
                name={profile.name}
                position={profile.position}
                friends={profile.friends}
                avatar={profile.avatar}
              />

              <PerformanceChartCard title="Evolución" year={2025} month="Enero" />

              {isLoading ? (
                <SkeletonCard />
              ) : isError ? (
                <ErrorState />
              ) : (
                <>
                  <StatsGrid stats={stats} />
                  <RecentMatchesSection matches={recentMatches} />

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
