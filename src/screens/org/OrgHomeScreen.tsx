import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const OrgHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestión de Torneos 🏆</Text>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>
      <Text style={styles.sub}>Organizador: {user?.fullName}</Text>

      <Card style={{ marginTop: theme.spacing[4] }}>
        <Text style={styles.cardTitle}>🥇 Torneo Apertura 2026</Text>
        <Text style={styles.cardText}>Equipos inscritos: 16 / 16</Text>
        <Text style={styles.cardText}>Fecha actual: Fecha 8 de 15</Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 14, color: theme.colors.brand.primary },
  logout: { color: theme.colors.semantic.danger, fontWeight: '700' },
  cardTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text.primary, marginBottom: 6 },
  cardText: { fontSize: 14, color: theme.colors.text.secondary, marginBottom: 2 },
});
