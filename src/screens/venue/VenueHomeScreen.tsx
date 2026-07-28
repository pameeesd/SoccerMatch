import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Button, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const VenueHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Administración de Sede 🏟️</Text>
          <Text style={styles.sub}>Complejo: {user?.fullName || 'Complejo Deportivo Biobío'}</Text>
        </View>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>

      <Text style={styles.sectionTitle}>📊 Ocupación de Canchas hoy (95%)</Text>

      <Card>
        <View style={styles.courtRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.courtName}>Cancha 1 — Pasto Sintético FIFA</Text>
            <Text style={styles.courtInfo}>Iluminación LED | 7v7 | $35.000 / hr</Text>
          </View>
          <StatusBadge status="active" label="90% Ocupada" />
        </View>
      </Card>

      <Card>
        <View style={styles.courtRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.courtName}>Cancha 2 — Techada Multicancha</Text>
            <Text style={styles.courtInfo}>Tablado Parquet | 5v5 | $28.000 / hr</Text>
          </View>
          <StatusBadge status="active" label="100% Reservada" />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>📅 Agenda de Horarios Hoy</Text>
      <Card>
        <Text style={styles.timeSlot}>19:00 - 20:00: Reservado (Pichanga FC)</Text>
        <Text style={styles.timeSlot}>20:00 - 21:00: Reservado (Liga Estudiantil)</Text>
        <Text style={styles.timeSlotHighlight}>21:00 - 22:00: DISPONIBLE (Tarifa Nocturna)</Text>
        <Button title="Bloquear / Editar Horario" variant="outline" style={{ marginTop: theme.spacing[3] }} />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[4] },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  logout: { color: theme.colors.semantic.danger, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[2], marginBottom: theme.spacing[2] },
  courtRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  courtName: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary },
  courtInfo: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 2 },
  timeSlot: { fontSize: 13, color: theme.colors.text.secondary, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle },
  timeSlotHighlight: { fontSize: 13, color: theme.colors.brand.neonAccent, paddingVertical: 4, fontWeight: '700' },
});
