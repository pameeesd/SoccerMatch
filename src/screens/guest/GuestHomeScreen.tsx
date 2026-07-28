import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { GuestGate, MatchCard } from '../../components';
import { theme } from '../../theme/theme';

export const GuestHomeScreen = ({ navigation }: any) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>SoccerMatch (Modo Lectura)</Text>
      <Text style={styles.sub}>Explora partidos y complejos deportivos</Text>

      <GuestGate onRegisterPress={() => navigation.navigate('Auth')} />

      <Text style={styles.sectionTitle}>👀 Partidos Abiertos en la Comunidad</Text>
      <MatchCard
        title="Pichanga Abierta 5v5"
        venueName="Canchas del Parque"
        date="Hoy 20:00 hrs"
        time="Pasto Sintético"
        status="active"
        statusLabel="Público"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary, textAlign: 'center' },
  sub: { fontSize: 14, color: theme.colors.brand.primary, textAlign: 'center', marginBottom: theme.spacing[4] },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[3], marginTop: theme.spacing[4] },
});
