import React from 'react';
import { StyleSheet, ScrollView, View, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { AppBarAction } from '@/components/navigation/TopAppBar/AppBarAction';
import { SectionHeader } from '@/components/composite/SectionHeader';
import { Button } from '@/components/ui/Button';

import { ResultScoreCard } from '@/components/match/results/ResultScoreCard';
import { GoalScorerCard } from '@/components/match/results/GoalScorerCard';
import { RewardCard } from '@/components/match/results/RewardCard';
import { MVPCard } from '@/components/match/results/MVPCard';

import { useMatchLifecycle } from '@/features/match-lifecycle/hooks/useMatchLifecycle';
import { theme } from '@/theme';

/**
 * MatchResultScreen — Pantalla de Resultado del Partido (1:1 con Figma).
 */
export function MatchResultScreen() {
  const router = useRouter();
  const { result } = useMatchLifecycle();

  const handleRatePlayers = () => {
    Alert.alert('Calificar Jugadores', 'Pantalla de votación MVP (Sprint futuro).');
  };

  const handleShare = () => {
    Alert.alert('Compartir', 'Enlace con el resumen del partido copiado.');
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header con botón compartir */}
      <TopAppBar
        showBack
        title="Resultado"
        onBackPress={() => router.replace('/(player)/matches' as any)}
        rightActions={<AppBarAction iconName="share" onPress={handleShare} />}
      />

      {/* 2. Área desplazable */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Marcador Final */}
          <ResultScoreCard
            homeTeam={result.homeTeam}
            awayTeam={result.awayTeam}
            scoreHome={result.scoreHome}
            scoreAway={result.scoreAway}
            winnerText={result.winnerText}
          />

          {/* Máximo Goleador */}
          <GoalScorerCard
            playerName={result.topScorer.playerName}
            goalsCount={result.topScorer.goalsCount}
          />

          {/* Sección Recompensas */}
          <View style={styles.section}>
            <SectionHeader title="RECOMPENSAS" />
            {result.rewards.map((r) => (
              <RewardCard
                key={r.id}
                emoji={r.emoji}
                title={r.title}
                valueText={r.valueText}
              />
            ))}
          </View>

          {/* MVP del Partido */}
          <MVPCard
            playerName={result.mvp.playerName}
            statsSummary={result.mvp.statsSummary}
          />

          {/* Acciones Inferiores (Calificar / Compartir) */}
          <View style={styles.footerActions}>
            <Button
              label="Calificar jugadores"
              variant="primary"
              size="lg"
              onPress={handleRatePlayers}
              style={styles.rateButton}
            />

            <Button
              label="Compartir"
              variant="secondary"
              size="lg"
              onPress={handleShare}
              style={styles.shareButton}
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
  section: {
    gap: theme.spacing[1],
    marginVertical: theme.spacing[2],
  },
  footerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    marginTop: theme.spacing[3],
  },
  rateButton: {
    flex: 2,
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
  shareButton: {
    flex: 1,
    borderRadius: theme.radius.pill,
  },
});

export default MatchResultScreen;
