import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SearchBox, TeamPills, MatchCard, FutCard, StatusBadge } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const PlayerHomeScreen = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Botón Flotante Superior para Volver al Menú de Pantallas */}
      <TouchableOpacity style={styles.backShowcaseBtn} onPress={logout}>
        <Text style={styles.backShowcaseText}>⬅️ Menú de Pantallas Figma</Text>
      </TouchableOpacity>

      {/* Header Con Perfil */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>¡Hola, {user?.fullName || 'Alexis'}! ⚽</Text>
          <Text style={styles.roleSub}>Perfil Jugador (Nivel 88)</Text>
        </View>
      </View>

      {/* Buscador de Figma (34px pill) */}
      <SearchBox placeholder="Buscar por comuna, equipo o jugador..." />

      {/* Pastillas de Equipos (Figma Horizontal Scroll) */}
      <Text style={styles.sectionTitle}>Equipos Seguidos</Text>
      <TeamPills />

      {/* Partido Destacado En Vivo */}
      <View style={styles.liveHeader}>
        <Text style={styles.sectionTitle}>Partido Destacado</Text>
        <StatusBadge status="live" label="EN VIVO" />
      </View>
      
      <MatchCard
        title="Real Biobío vs Dep. Concepción"
        venueName="Cancha 1 - Pasto Sintético FIFA"
        date="HOY"
        time="20:00"
        status="LIVE"
        homeScore={2}
        awayScore={1}
      />

      <View style={{ marginTop: theme.spacing[3] }}>
        <MatchCard
          title="Pichanga Nocturna 7v7"
          venueName="Complejo Don Bosco"
          date="28 Jul"
          time="21:30"
          status="WAITING_PLAYERS"
          pricePerPlayer={3500}
          playersNeeded={3}
        />
      </View>

      {/* Ficha EA FC FutCard */}
      <Text style={styles.sectionTitle}>Tu Ficha de Jugador (FutCard)</Text>
      <FutCard
        rating={88}
        position="DC"
        name="A. SÁNCHEZ"
        pac={92}
        sho={89}
        pas={84}
        dri={90}
        def={45}
        phy={82}
        rarity="legendary"
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  backShowcaseBtn: { backgroundColor: theme.colors.bg.surfaceRaised, paddingVertical: 8, paddingHorizontal: 12, borderRadius: theme.radius.pill, alignSelf: 'flex-start', marginBottom: theme.spacing[3], borderWidth: 1, borderColor: theme.colors.border.brand },
  backShowcaseText: { color: theme.colors.brand.primary, fontSize: 12, fontWeight: '800' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing[3] },
  greeting: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  roleSub: { fontSize: 13, color: theme.colors.brand.primary, marginTop: 2, fontWeight: '600' },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: theme.colors.text.primary, marginTop: theme.spacing[4], marginBottom: theme.spacing[2] },
  liveHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: theme.spacing[2] },
});
