import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const VenueHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Administración de Sede 🏟️</Text>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>
      <Text style={styles.sub}>Complejo: {user?.fullName}</Text>

      <Card style={{ marginTop: theme.spacing[4] }}>
        <Text style={styles.cardTitle}>📊 Ocupación del Día</Text>
        <Text style={styles.cardText}>Cancha 1 (Pasto Sintético): 90% Reservada</Text>
        <Text style={styles.cardText}>Cancha 2 (Techada LED): 100% Reservada</Text>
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
