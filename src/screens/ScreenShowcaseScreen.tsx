import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../theme/theme';
import { useAuth } from '../data/AuthContext';
import { Role } from '../types/user';

interface ScreenItem {
  id: string;
  title: string;
  category: string;
  role: Role;
  description: string;
}

export const ScreenShowcaseScreen = () => {
  const { login, setGuestMode } = useAuth();

  const screensList: ScreenItem[] = [
    {
      id: 'player-home',
      title: '⚽ Home Jugador (Figma Core)',
      category: 'Modo Jugador',
      role: 'player',
      description: 'Buscador 34px pill, pastillas de equipos (UCH, UC, COL), Partido Live y FutCard EA FC.',
    },
    {
      id: 'coach-home',
      title: '📋 Modo Entrenador (Pizarra 4-3-3)',
      category: 'Modo Entrenador',
      role: 'coach',
      description: 'Esquema táctico 4-3-3, citación por dorsal y lista de plantel.',
    },
    {
      id: 'venue-home',
      title: '🏟️ Modo Sede / Canchas',
      category: 'Modo Sede',
      role: 'venue',
      description: 'Ocupación porcentual de canchas (Pasto Sintético 90%, Techada 100%) y agenda gráfica.',
    },
    {
      id: 'org-home',
      title: '🏆 Modo Organización (Ligas Biobío)',
      category: 'Modo Organización',
      role: 'organization',
      description: 'Tabla oficial de posiciones (PTS, PJ, DIF) y consola de árbitro / marcador en vivo.',
    },
    {
      id: 'guest-home',
      title: '👤 Modo Invitado (Gating)',
      category: 'Modo Invitado',
      role: 'guest',
      description: 'Exploración de contenido público + compuerta GuestGate de conversión.',
    },
  ];

  const handleSelectScreen = (item: ScreenItem) => {
    if (item.role === 'guest') {
      setGuestMode();
    } else {
      login(
        {
          id: `demo-${item.role}`,
          email: `${item.role}@soccermatch.cl`,
          username: `Demo${item.role}`,
          fullName: `Usuario ${item.category}`,
          role: item.role,
        },
        'token-demo-2026'
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>SoccerMatch Figma Showcase 📱</Text>
        <Text style={styles.subtitle}>Selecciona cualquier pantalla para revisarla detalle por detalle:</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {screensList.map((screen) => (
          <TouchableOpacity
            key={screen.id}
            style={styles.card}
            onPress={() => handleSelectScreen(screen)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardCategory}>{screen.category.toUpperCase()}</Text>
            <Text style={styles.cardTitle}>{screen.title}</Text>
            <Text style={styles.cardDesc}>{screen.description}</Text>
            <View style={styles.openBtn}>
              <Text style={styles.openBtnText}>Ver Pantalla ➔</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  header: { paddingTop: theme.spacing[10], paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[4], backgroundColor: theme.colors.bg.surface },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 13, color: theme.colors.text.secondary, marginTop: 4 },
  scroll: { flex: 1 },
  content: { padding: theme.spacing[4], gap: theme.spacing[3] },
  card: {
    backgroundColor: theme.colors.bg.surfaceRaised,
    borderRadius: theme.radius.lg,
    padding: theme.spacing[4],
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  cardCategory: { fontSize: 11, fontWeight: '800', color: theme.colors.brand.primary, letterSpacing: 1 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: theme.colors.text.primary, marginTop: 4 },
  cardDesc: { fontSize: 12, color: theme.colors.text.secondary, marginTop: 6, lineHeight: 18 },
  openBtn: { marginTop: theme.spacing[3], alignSelf: 'flex-end', backgroundColor: theme.colors.brand.primary + '20', paddingHorizontal: theme.spacing[3], paddingVertical: 6, borderRadius: theme.radius.pill },
  openBtnText: { color: theme.colors.brand.primary, fontWeight: '800', fontSize: 12 },
});
