import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SearchBox, MatchCard, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';
import { Match } from '../../types';

export const MatchHubScreen = () => {
  const [activeTab, setActiveTab] = useState<'agendados' | 'live' | 'salas'>('agendados');

  const mockLiveMatches: Match[] = [
    {
      id: 'live-1',
      title: 'Real Biobío vs Dep. Concepción',
      venueName: 'Cancha 1 - Pasto Sintético FIFA',
      date: 'HOY',
      time: '20:00',
      status: 'LIVE',
      homeTeam: 'Real Biobío',
      awayTeam: 'Dep. Concepción',
      homeScore: 2,
      awayScore: 1,
    },
  ];

  const mockRooms: Match[] = [
    {
      id: 'room-1',
      title: 'Pichanga Nocturna 7v7 (Faltan 3)',
      venueName: 'Complejo Don Bosco',
      date: '28 Jul',
      time: '21:30',
      status: 'WAITING_PLAYERS',
      homeTeam: 'Equipo Creador',
      awayTeam: 'Buscando Rival',
      pricePerPlayer: 3500,
      playersNeeded: 3,
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Centro de Partidos ⚽</Text>
        <SearchBox placeholder="Buscar por cancha, rival o comuna..." />

        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'agendados' && styles.tabActive]}
            onPress={() => setActiveTab('agendados')}
          >
            <Text style={[styles.tabText, activeTab === 'agendados' && styles.tabTextActive]}>Agendados</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'live' && styles.tabActive]}
            onPress={() => setActiveTab('live')}
          >
            <Text style={[styles.tabText, activeTab === 'live' && styles.tabTextActive]}>🔴 En Vivo</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, activeTab === 'salas' && styles.tabActive]}
            onPress={() => setActiveTab('salas')}
          >
            <Text style={[styles.tabText, activeTab === 'salas' && styles.tabTextActive]}>Salas / Fills</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {activeTab === 'live' && (
          <View style={{ gap: theme.spacing[3] }}>
            <StatusBadge status="live" label="1 Partido Oficial Transcurriendo" />
            {mockLiveMatches.map((m) => (
              <MatchCard
                key={m.id}
                id={m.id}
                title={m.title}
                venueName={m.venueName}
                date={m.date}
                time={m.time}
                status={m.status}
                homeTeam={m.homeTeam}
                awayTeam={m.awayTeam}
                homeScore={m.homeScore}
                awayScore={m.awayScore}
              />
            ))}
          </View>
        )}

        {activeTab === 'agendados' && (
          <View style={{ gap: theme.spacing[3] }}>
            <Text style={styles.sectionHeader}>Próximos Enfrentamientos</Text>
            {mockLiveMatches.map((m) => (
              <MatchCard
                key={m.id}
                id={m.id}
                title={m.title}
                venueName={m.venueName}
                date={m.date}
                time={m.time}
                status={m.status}
                homeTeam={m.homeTeam}
                awayTeam={m.awayTeam}
                homeScore={m.homeScore}
                awayScore={m.awayScore}
              />
            ))}
          </View>
        )}

        {activeTab === 'salas' && (
          <View style={{ gap: theme.spacing[3] }}>
            <Text style={styles.sectionHeader}>Salas Buscando Jugadores (Matchmaking)</Text>
            {mockRooms.map((m) => (
              <MatchCard
                key={m.id}
                id={m.id}
                title={m.title}
                venueName={m.venueName}
                date={m.date}
                time={m.time}
                status={m.status}
                homeTeam={m.homeTeam}
                awayTeam={m.awayTeam}
                pricePerPlayer={m.pricePerPlayer}
                playersNeeded={m.playersNeeded}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* FAB Botón Flotante para Crear Partido */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>＋ Crear Partido</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  header: { paddingTop: theme.spacing[10], paddingHorizontal: theme.spacing[4], backgroundColor: theme.colors.bg.surface },
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary, marginBottom: theme.spacing[3] },
  tabContainer: { flexDirection: 'row', marginTop: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle },
  tab: { flex: 1, paddingVertical: theme.spacing[3], alignItems: 'center' },
  tabActive: { borderBottomWidth: 2, borderBottomColor: theme.colors.brand.primary },
  tabText: { fontSize: 13, color: theme.colors.text.secondary, fontWeight: '600' },
  tabTextActive: { color: theme.colors.brand.primary, fontWeight: '800' },
  scroll: { flex: 1 },
  content: { padding: theme.spacing[4], paddingBottom: theme.spacing[16] },
  sectionHeader: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[2] },
  fab: {
    position: 'absolute',
    bottom: theme.spacing[6],
    right: theme.spacing[4],
    backgroundColor: theme.colors.brand.primary,
    paddingHorizontal: theme.spacing[5],
    paddingVertical: theme.spacing[3],
    borderRadius: theme.radius.pill,
    elevation: 8,
    shadowColor: theme.colors.brand.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  fabText: { color: theme.colors.text.inverse, fontWeight: '800', fontSize: 15 },
});
