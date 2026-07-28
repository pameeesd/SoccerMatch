import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';
import { FeatureLockCard } from '@/components/membership/FeatureLockCard';
import { Text } from '@/components/ui/Text';
import type { UserMode } from '@/shared/types/capabilities';
import { theme } from '@/theme';

export interface StatsScreenProps {
  mode?: UserMode;
}

/**
 * StatsScreen (Estadísticas) — Pantalla de estadísticas de jugador / equipo.
 * Soporta modo 'player' (por defecto) y modo 'guest' (bloqueado con FeatureLockCard).
 */
export function StatsScreen({ mode = 'player' }: StatsScreenProps) {
  const router = useRouter();
  const isGuest = mode === 'guest';

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'stats') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  return (
    <Screen scroll={false}>
      {/* Top Bar */}
      <TopAppBar
        showBack={isGuest}
        title="Estadísticas"
        onBackPress={isGuest ? () => router.back() : undefined}
      />

      {/* Contenido desplazable */}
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
              description="Regístrate con un plan para registrar y revisar tus estadísticas."
              onJoin={() => router.push('/(public)/choose-membership' as any)}
            />
          ) : (
            /* Modo Jugador: Estadísticas */
            <Text variant="body.md" color="muted">
              Estadísticas detalladas del jugador
            </Text>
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
});

export default StatsScreen;
