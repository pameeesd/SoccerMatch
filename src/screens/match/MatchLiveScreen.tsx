import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Button, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';

export const MatchLiveScreen = () => {
  const [matchState, setMatchState] = useState<'LIVE' | 'PAUSED' | 'HALFTIME' | 'FINISHED'>('LIVE');
  const [homeScore, setHomeScore] = useState(2);
  const [awayScore, setAwayScore] = useState(1);
  const [events, setEvents] = useState([
    { min: '12\'', type: '⚽ Gol', player: 'Alexis Sánchez (Real Biobío)' },
    { min: '28\'', type: '🟨 Tarjeta Amarilla', player: 'Gary Medel (Dep. Concepción)' },
    { min: '39\'', type: '⚽ Gol', player: 'Eduardo Vargas (Dep. Concepción)' },
    { min: '55\'', type: '⚽ Gol', player: 'Arturo Vidal (Real Biobío)' },
  ]);

  const handleGoalHome = () => {
    setHomeScore(homeScore + 1);
    setEvents([{ min: '67\'', type: '⚽ Gol', player: 'Real Biobío' }, ...events]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header Marcador */}
      <Card style={{ backgroundColor: theme.colors.bg.surfaceRaised, alignItems: 'center' }}>
        <StatusBadge status={matchState === 'LIVE' ? 'live' : 'active'} label={matchState} />
        
        <View style={styles.scoreboard}>
          <View style={styles.teamBox}>
            <Text style={styles.teamName}>Real Biobío</Text>
            <Text style={styles.score}>{homeScore}</Text>
          </View>
          <Text style={styles.vs}>VS</Text>
          <View style={styles.teamBox}>
            <Text style={styles.teamName}>Dep. Concepción</Text>
            <Text style={styles.score}>{awayScore}</Text>
          </View>
        </View>

        <Text style={styles.timer}>⏱️ 67:45 (2do Tiempo)</Text>
      </Card>

      {/* Controles de Partido Live */}
      <Text style={styles.sectionTitle}>⚡ Registrar Incidencia en Vivo</Text>
      <View style={styles.controlsGrid}>
        <Button title="⚽ Gol Local" onPress={handleGoalHome} style={{ flex: 1 }} />
        <Button title="🟨 Amarilla" variant="secondary" style={{ flex: 1 }} />
        <Button title="🟥 Roja" variant="secondary" style={{ flex: 1 }} />
      </View>

      {/* Control de Transición de Estados */}
      <View style={styles.stateControls}>
        <TouchableOpacity style={styles.stateBtn} onPress={() => setMatchState(matchState === 'PAUSED' ? 'LIVE' : 'PAUSED')}>
          <Text style={styles.stateBtnText}>{matchState === 'PAUSED' ? '▶️ Reanudar' : '⏸️ Pausar'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.stateBtn} onPress={() => setMatchState('HALFTIME')}>
          <Text style={styles.stateBtnText}>⏸️ Entretiempo</Text>
        </TouchableOpacity>
      </View>

      {/* Timeline de Eventos en Tiempo Real */}
      <Text style={styles.sectionTitle}>📜 Cronología del Partido</Text>
      <Card style={{ padding: 0 }}>
        {events.map((ev, index) => (
          <View key={index} style={styles.eventRow}>
            <Text style={styles.eventMin}>{ev.min}</Text>
            <Text style={styles.eventType}>{ev.type}</Text>
            <Text style={styles.eventPlayer}>{ev.player}</Text>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  scoreboard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', marginVertical: theme.spacing[3] },
  teamBox: { alignItems: 'center', flex: 1 },
  teamName: { fontSize: 14, fontWeight: '700', color: theme.colors.text.primary, textAlign: 'center' },
  score: { fontSize: 36, fontWeight: '900', color: theme.colors.brand.primary, marginTop: 4 },
  vs: { fontSize: 16, fontWeight: '800', color: theme.colors.text.muted, marginHorizontal: theme.spacing[2] },
  timer: { fontSize: 14, fontWeight: '700', color: theme.colors.brand.neonAccent, marginTop: 2 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  controlsGrid: { flexDirection: 'row', gap: theme.spacing[2] },
  stateControls: { flexDirection: 'row', gap: theme.spacing[2], marginTop: theme.spacing[3] },
  stateBtn: { flex: 1, backgroundColor: theme.colors.bg.surface, padding: theme.spacing[3], borderRadius: theme.radius.md, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border.default },
  stateBtnText: { color: theme.colors.text.primary, fontWeight: '700', fontSize: 12 },
  eventRow: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing[3], borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle, gap: theme.spacing[2] },
  eventMin: { fontSize: 12, fontWeight: '800', color: theme.colors.brand.primary, width: 36 },
  eventType: { fontSize: 13, fontWeight: '700', color: theme.colors.text.primary },
  eventPlayer: { fontSize: 12, color: theme.colors.text.secondary, flex: 1, textAlign: 'right' },
});
