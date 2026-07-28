import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Button } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const CoachHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Panel de Entrenador 📋</Text>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>
      <Text style={styles.sub}>DT: {user?.fullName}</Text>

      <Card style={{ marginTop: theme.spacing[4] }}>
        <Text style={styles.cardTitle}>⚽ Próxima Convocatoria</Text>
        <Text style={styles.cardText}>Rival: Deportivo Concepción FC</Text>
        <Text style={styles.cardText}>Formación Sugerida: 4-3-3 Ofensivo</Text>
        <Button title="Gestionar Plantilla" style={{ marginTop: theme.spacing[3] }} />
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 14, color: theme.colors.brand.primary, marginBottom: theme.spacing[4] },
  logout: { color: theme.colors.semantic.danger, fontWeight: '700' },
  cardTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text.primary, marginBottom: 6 },
  cardText: { fontSize: 14, color: theme.colors.text.secondary, marginBottom: 2 },
});
