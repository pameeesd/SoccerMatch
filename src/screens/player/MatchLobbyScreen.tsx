import React from 'react';
import { StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { AppBarAction } from '@/components/navigation/TopAppBar/AppBarAction';

import { MatchLobbyHeader } from '@/components/match/lobby/MatchLobbyHeader';
import { PlayerRosterList } from '@/components/match/lobby/PlayerRosterList';
import { LobbyFooterActions } from '@/components/match/lobby/LobbyFooterActions';

import { useMatchLifecycle } from '@/features/match-lifecycle/hooks/useMatchLifecycle';
import { theme } from '@/theme';

/**
 * MatchLobbyScreen — Pantalla Sala del Partido (Pre-Partido 1:1 con Figma).
 */
export function MatchLobbyScreen() {
  const router = useRouter();
  const { lobby, startMatch } = useMatchLifecycle();

  const handleInvite = () => {
    Alert.alert('Invitar jugadores', 'Enlace de invitación copiado al portapapeles.');
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header con flecha e ícono de mensaje */}
      <TopAppBar
        showBack
        title="Sala del partido"
        onBackPress={() => router.back()}
        rightActions={<AppBarAction iconName="message" />}
      />

      {/* 2. Contenido desplazable */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Encabezado con equipos y estado de reserva */}
          <MatchLobbyHeader
            homeTeam={lobby.homeTeam}
            awayTeam={lobby.awayTeam}
            dateTimeText={lobby.dateTimeText}
            venueText={lobby.venueText}
            reservationConfirmed={lobby.reservationConfirmed}
          />

          {/* Plantel de Jugadores */}
          <PlayerRosterList
            players={lobby.players}
            confirmedCount={lobby.confirmedCount}
            totalCount={lobby.totalCount}
          />

          {/* Acciones Inferiores (Iniciar partido / Invitar) */}
          <LobbyFooterActions onStartMatch={startMatch} onInvite={handleInvite} />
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
});

export default MatchLobbyScreen;
