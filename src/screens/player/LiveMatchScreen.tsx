import React from 'react';
import { StyleSheet, ScrollView, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

import { LiveScoreboard } from '@/components/match/live/LiveScoreboard';
import { LiveActionBar } from '@/components/match/live/LiveActionBar';
import { MatchTimeline } from '@/components/match/live/MatchTimeline';

import { useMatchLifecycle } from '@/features/match-lifecycle/hooks/useMatchLifecycle';
import { theme } from '@/theme';

/**
 * LiveMatchScreen — Pantalla Partido en Vivo (1:1 con Figma).
 */
export function LiveMatchScreen() {
  const router = useRouter();
  const { liveMatch, finishMatch } = useMatchLifecycle();

  const handleAction = (actionName: string) => {
    Alert.alert('Acción registrada', `Evento "${actionName}" añadido al cronograma.`);
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header con badge EN VIVO */}
      <TopAppBar
        showBack
        title="Partido en vivo"
        onBackPress={() => router.back()}
        rightActions={<Badge label="• EN VIVO" tone="live" />}
      />

      {/* 2. Área desplazable */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Marcador En Vivo */}
          <LiveScoreboard
            homeTeam={liveMatch.homeTeam}
            awayTeam={liveMatch.awayTeam}
            scoreHome={liveMatch.scoreHome}
            scoreAway={liveMatch.scoreAway}
            timeText={liveMatch.timeText}
          />

          {/* Barra de Acciones Rápida (Gol, Asistencia, Tarjeta, Falta) */}
          <LiveActionBar
            onGoal={() => handleAction('Gol')}
            onAssist={() => handleAction('Asistencia')}
            onCard={() => handleAction('Tarjeta')}
            onFoul={() => handleAction('Falta')}
          />

          {/* Cronología de Eventos */}
          <MatchTimeline events={liveMatch.timeline} />

          {/* Acciones Inferiores (Finalizar / Medio tiempo) */}
          <View style={styles.footerActions}>
            <Button
              label="Finalizar"
              variant="danger"
              size="lg"
              onPress={finishMatch}
              style={styles.finishButton}
            />

            <Button
              label="Medio tiempo"
              variant="secondary"
              size="lg"
              onPress={() => handleAction('Medio tiempo')}
              style={styles.halfTimeButton}
            />
          </View>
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
  footerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: theme.spacing[4],
  },
  finishButton: {
    flex: 1,
    borderRadius: theme.radius.pill,
  },
  halfTimeButton: {
    flex: 1,
    borderRadius: theme.radius.pill,
  },
});

export default LiveMatchScreen;
