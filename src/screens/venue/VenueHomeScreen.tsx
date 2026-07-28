import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, StatusBadge, Button } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const VenueHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backShowcaseBtn} onPress={logout}>
        <Text style={styles.backShowcaseText}>⬅️ Menú de Pantallas Figma</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Administración de Sede 🏟️</Text>
          <Text style={styles.sub}>Complejo: {user?.fullName || 'Don Bosco Complejo'}</Text>
        </View>
      </View>

      <Card>
        <Text style={styles.cardTitle}>Estado de Canchas (Ocupación Hoy)</Text>
        <View style={styles.courtRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.courtName}>Cancha 1 - Pasto Sintético FIFA</Text>
            <Text style={styles.courtSub}>Ocupación: 90% (9 de 10 bloques)</Text>
          </View>
          <StatusBadge status="active" label="Operativa" />
        </View>

        <View style={[styles.courtRow, { marginTop: theme.spacing[3] }]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.courtName}>Cancha 2 - Techada LED</Text>
            <Text style={styles.courtSub}>Ocupación: 100% (Reservada completa)</Text>
          </View>
          <StatusBadge status="active" label="Completa" />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>📅 Reservas del Día (Agenda)</Text>
      <Card style={{ backgroundColor: theme.colors.bg.surfaceRaised }}>
        <Text style={styles.bookingTime}>20:00 - 21:00 (Cancha 1)</Text>
        <Text style={styles.bookingTitle}>Partido 7v7 - Creador: Alexis Sánchez</Text>
        <Text style={styles.bookingStatus}>Pago: Confirmado ($35.000)</Text>
        <Button title="Marcar Check-in Jugadores" style={{ marginTop: theme.spacing[3] }} />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  backShowcaseBtn: { backgroundColor: theme.colors.bg.surfaceRaised, paddingVertical: 8, paddingHorizontal: 12, borderRadius: theme.radius.pill, alignSelf: 'flex-start', marginBottom: theme.spacing[3], borderWidth: 1, borderColor: theme.colors.border.brand },
  backShowcaseText: { color: theme.colors.brand.primary, fontSize: 12, fontWeight: '800' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[4] },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[3] },
  courtRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  courtName: { fontSize: 14, fontWeight: '700', color: theme.colors.text.primary },
  courtSub: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  bookingTime: { fontSize: 13, fontWeight: '800', color: theme.colors.brand.neonAccent },
  bookingTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary, marginTop: 2 },
  bookingStatus: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 2 },
});
