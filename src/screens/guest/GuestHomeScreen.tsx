import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MatchCard, GuestGate, Button } from '../../components';
import { theme } from '../../theme/theme';

export const GuestHomeScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Modo Invitado ⚽</Text>
        <Text style={styles.sub}>Exploración Pública Libre</Text>
      </View>

      <Text style={styles.sectionTitle}>⚽ Partidos de la Fecha (Solo Lectura)</Text>
      <MatchCard
        title="Real Biobío vs Dep. Concepción"
        venueName="Cancha 1 - Pasto Sintético"
        date="HOY"
        time="20:00"
        status="READY"
      />

      <GuestGate
        title="¿Quieres Unirte o Crear un Partido?"
        subtitle="Regístrate o elige un plan para desbloquear la reserva de canchas, chat de equipo y perfil competitivo."
      />

      <Button title="Explorar Planes Disponibles" style={{ marginTop: theme.spacing[4] }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { marginBottom: theme.spacing[4] },
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[2] },
});
