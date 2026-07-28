import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, StatusBadge, Button } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const CoachHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backShowcaseBtn} onPress={logout}>
        <Text style={styles.backShowcaseText}>⬅️ Menú de Pantallas Figma</Text>
      </TouchableOpacity>

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Modo Entrenador 📋</Text>
          <Text style={styles.sub}>DT: {user?.fullName || 'Ricardo Gareca'}</Text>
        </View>
      </View>

      <Card>
        <Text style={styles.cardTitle}>Pizarra Táctica (4-3-3 Attacking)</Text>
        <View style={styles.fieldTactical}>
          <Text style={styles.tacticalPos}>POR: Cortés</Text>
          <Text style={styles.tacticalPos}>DEF: Isla - Maripán - Díaz - Suazo</Text>
          <Text style={styles.tacticalPos}>MED: Pulgar - Echeverría - Valdés</Text>
          <Text style={styles.tacticalPos}>DEL: Osorio - Alexis - Vargas</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Próxima Sesión de Entrenamiento</Text>
      <Card style={{ backgroundColor: theme.colors.bg.surfaceRaised }}>
        <View style={styles.row}>
          <Text style={styles.sessionTitle}>Entrenamiento Físico/Táctico</Text>
          <StatusBadge status="active" label="Confirmado" />
        </View>
        <Text style={styles.sessionDetail}>📅 Mañana 09:00 AM | Cancha Don Bosco</Text>
        <Text style={styles.sessionDetail}>👥 18 Convocados | 2 Ausencias</Text>
        <Button title="Pasar Lista / Evaluar Plantel" style={{ marginTop: theme.spacing[3] }} />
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
  cardTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[2] },
  fieldTactical: { backgroundColor: theme.colors.bg.sunken, padding: theme.spacing[3], borderRadius: theme.radius.md, gap: theme.spacing[1] },
  tacticalPos: { color: theme.colors.brand.accent, fontSize: 12, fontWeight: '700' },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sessionTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary },
  sessionDetail: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 4 },
});
