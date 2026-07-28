import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MatchCard, Card } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const PlayerHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcome}>¡Hola, {user?.fullName || 'Jugador'}!</Text>
          <Text style={styles.sub}>Listo para la próxima pichanga</Text>
        </View>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>

      <Text style={styles.sectionTitle}>⚽ Partidos Disponibles Cercanos</Text>
      <MatchCard
        title="Pichanga 7 vs 7 Nocturna"
        venueName="Complejo Deportivo Biobío"
        date="Hoy 28 Jul"
        time="21:00 hrs"
        status="active"
        statusLabel="Quedan 2 cupos"
      />
      <MatchCard
        title="Desafío Ligas Concepción"
        venueName="Canchas Don Bosco"
        date="Mañana 29 Jul"
        time="19:30 hrs"
        status="pending"
        statusLabel="Confirmando"
      />

      <Card style={{ marginTop: theme.spacing[4] }}>
        <Text style={styles.cardHeader}>📊 Tu Rendimiento este Mes</Text>
        <Text style={theme.typography.body.md}>12 partidos jugados | 8 victorias | MVP x3</Text>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[6] },
  welcome: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  sub: { fontSize: 13, color: theme.colors.text.secondary },
  logout: { color: theme.colors.semantic.danger, fontWeight: '700' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text.primary, marginBottom: theme.spacing[3] },
  cardHeader: { fontSize: 16, fontWeight: '700', color: theme.colors.brand.primary, marginBottom: 4 },
});
