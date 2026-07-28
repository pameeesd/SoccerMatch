import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MatchCard, GuestGate, Button } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const GuestHomeScreen = () => {
  const { logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backShowcaseBtn} onPress={logout}>
        <Text style={styles.backShowcaseText}>⬅️ Menú de Pantallas Figma</Text>
      </TouchableOpacity>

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
  backShowcaseBtn: { backgroundColor: theme.colors.bg.surfaceRaised, paddingVertical: 8, paddingHorizontal: 12, borderRadius: theme.radius.pill, alignSelf: 'flex-start', marginBottom: theme.spacing[3], borderWidth: 1, borderColor: theme.colors.border.brand },
  backShowcaseText: { color: theme.colors.brand.primary, fontSize: 12, fontWeight: '800' },
  header: { marginBottom: theme.spacing[4] },
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[2] },
});
