import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SearchBox, TeamPills, MatchCard, Card, FutCard } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const PlayerHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.logoTitle}>SOCCER<Text style={{ color: theme.colors.brand.neonAccent }}>MATCH</Text></Text>
          <Text style={styles.welcome}>¡Hola, {user?.fullName || 'Jugador'}!</Text>
        </View>
        <Text style={styles.logout} onPress={logout}>Salir</Text>
      </View>

      {/* Buscador Figma (34px pill shape) */}
      <SearchBox placeholder="Busca un partido, jugador o equipo" />

      {/* Pastillas de filtro por equipo (UCH, UC, COL) */}
      <TeamPills />

      {/* Tag EN VIVO */}
      <View style={styles.liveTagRow}>
        <View style={styles.liveDot} />
        <Text style={styles.liveText}>EN VIVO (2 PARTIDOS)</Text>
      </View>

      {/* Tarjetas de partido 82px alto */}
      <MatchCard
        title="Pichanga Nocturna 7v7"
        venueName="Complejo Deportivo Biobío"
        date="Hoy"
        time="21:00 hrs"
        status="active"
        statusLabel="EN JUEGO (2-1)"
      />
      <MatchCard
        title="Desafío Ligas Concepción"
        venueName="Canchas Don Bosco"
        date="Mañana"
        time="19:30 hrs"
        status="pending"
        statusLabel="Quedan 2 cupos"
      />

      {/* Tarjeta de Ficha de Jugador EA FC FIFA */}
      <Text style={styles.sectionTitle}>🏆 Ficha de Rendimiento</Text>
      <View style={{ alignItems: 'center', marginVertical: theme.spacing[2] }}>
        <FutCard
          rating={88}
          position="DC"
          name={user?.username || 'JUGADOR'}
          pac={92}
          sho={89}
          pas={84}
          dri={90}
          def={45}
          phy={82}
          rarity="legendary"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[3] },
  logoTitle: { fontSize: 22, fontWeight: '900', color: theme.colors.text.primary, letterSpacing: 1 },
  welcome: { fontSize: 14, color: theme.colors.text.secondary, marginTop: 2 },
  logout: { color: theme.colors.semantic.danger, fontWeight: '700', fontSize: 13 },
  liveTagRow: { flexDirection: 'row', alignItems: 'center', marginVertical: theme.spacing[3] },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: theme.colors.semantic.success, marginRight: 6 },
  liveText: { fontSize: 12, fontWeight: '800', color: theme.colors.brand.neonAccent, letterSpacing: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
});
