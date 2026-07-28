import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

import { MatchTypeSelector } from '@/components/match/creation/MatchTypeSelector';
import { SportModeSelector } from '@/components/match/creation/SportModeSelector';
import { MatchSettingRow } from '@/components/match/creation/MatchSettingRow';
import { MatchmakingCard } from '@/components/match/creation/MatchmakingCard';

import { useMatchLifecycle } from '@/features/match-lifecycle/hooks/useMatchLifecycle';
import { theme } from '@/theme';

/**
 * CreateMatchScreen — Pantalla de Creación de Partido (1:1 con Figma).
 */
export function CreateMatchScreen() {
  const router = useRouter();
  const {
    matchType,
    setMatchType,
    sportMode,
    setSportMode,
    dateTimeText,
    venueText,
    invitedPlayersText,
    matchmakingEnabled,
    setMatchmakingEnabled,
    createMatch,
  } = useMatchLifecycle();

  return (
    <Screen scroll={false}>
      {/* 1. Header con flecha atrás */}
      <TopAppBar showBack title="Crear partido" onBackPress={() => router.back()} />

      {/* 2. Formulario en Scroll */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Tipo de Partido */}
          <View style={styles.section}>
            <SectionHeader title="TIPO DE PARTIDO" />
            <MatchTypeSelector value={matchType} onChange={setMatchType} />
          </View>

          {/* Modalidad */}
          <View style={styles.section}>
            <SectionHeader title="MODALIDAD" />
            <SportModeSelector selected={sportMode} onSelect={setSportMode} />
          </View>

          {/* Configuración (Fecha, Sede, Invitar) en tarjeta */}
          <Card level="surface" style={styles.settingsCard}>
            <MatchSettingRow icon="calendar" title="Fecha y hora" value={dateTimeText} />
            <MatchSettingRow icon="map-pin" title="Sede" value={venueText} />
            <MatchSettingRow icon="user" title="Invitar compañeros" value={invitedPlayersText} showDivider={false} />
          </Card>

          {/* Matchmaking */}
          <MatchmakingCard enabled={matchmakingEnabled} onToggle={setMatchmakingEnabled} />

          {/* Botón Principal */}
          <Button
            label="Crear partido"
            variant="primary"
            size="lg"
            onPress={createMatch}
            style={styles.submitButton}
          />
        </PageContainer>
      </ScrollView>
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
  section: {
    gap: theme.spacing[1],
    marginVertical: theme.spacing[2],
  },
  settingsCard: {
    padding: 0,
    overflow: 'hidden',
    backgroundColor: theme.colors.bg.surface,
    borderRadius: theme.radius.lg,
    marginVertical: theme.spacing[2],
  },
  submitButton: {
    marginTop: theme.spacing[4],
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
});

export default CreateMatchScreen;
