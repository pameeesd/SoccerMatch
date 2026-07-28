import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Button, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const CoachHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Panel de Entrenador 📋</Text>
          <Text style={styles.sub}>DT: {user?.fullName || 'Director Técnico'}</Text>
        </View>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>

      <Card style={{ marginTop: theme.spacing[3] }}>
        <Text style={styles.cardHeader}>⚽ Próximo Partido: Fecha 9</Text>
        <Text style={styles.matchTitle}>Deportivo Concepción FC vs Real Biobío</Text>
        <Text style={styles.detail}>Sábado 20:00 hrs | Cancha 1 Don Bosco</Text>
      </Card>

      <Text style={styles.sectionTitle}>📋 Convocatoria de Jugadores (11/14)</Text>
      <Card>
        <View style={styles.squadRow}>
          <Text style={styles.playerName}>1. Claudio Bravo (ARQ)</Text>
          <StatusBadge status="active" label="Confirmado" />
        </View>
        <View style={styles.squadRow}>
          <Text style={styles.playerName}>8. Arturo Vidal (MC)</Text>
          <StatusBadge status="active" label="Confirmado" />
        </View>
        <View style={styles.squadRow}>
          <Text style={styles.playerName}>7. Alexis Sánchez (DC)</Text>
          <StatusBadge status="pending" label="Pendiente" />
        </View>
      </Card>

      <Text style={styles.sectionTitle}>🛡️ Formación Táctica (4-3-3)</Text>
      <Card style={styles.tacticsCard}>
        <Text style={styles.tacticTitle}>Cancha Principal - Esquema 4-3-3</Text>
        <Text style={styles.tacticDesc}>Ataque por las bandas / Presión alta tras pérdida</Text>
        <Button title="Modificar Alineación Táctica" variant="outline" style={{ marginTop: theme.spacing[3] }} />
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
  cardHeader: { fontSize: 14, fontWeight: '700', color: theme.colors.brand.primary, marginBottom: 4 },
  matchTitle: { fontSize: 16, fontWeight: '800', color: theme.colors.text.primary },
  detail: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 2 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  squadRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: theme.spacing[2], borderBottomWidth: 1, borderBottomColor: theme.colors.border.subtle },
  playerName: { fontSize: 14, color: theme.colors.text.primary, fontWeight: '600' },
  tacticsCard: { backgroundColor: theme.colors.bg.surfaceRaised },
  tacticTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary },
  tacticDesc: { fontSize: 13, color: theme.colors.text.secondary, marginTop: 2 },
});
