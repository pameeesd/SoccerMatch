import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';
import { Role } from '../../types/user';

const ROLES: { id: Role; title: string; desc: string }[] = [
  { id: 'player', title: '⚽ Jugador', desc: 'Busca partidos, arma equipos y sube de nivel' },
  { id: 'coach', title: '📋 Entrenador', desc: 'Gestiona convocatorias y pizarras tácticas' },
  { id: 'venue', title: '🏟️ Sede', desc: 'Administra tus canchas y horarios de reserva' },
  { id: 'organization', title: '🏆 Organización', desc: 'Crea torneos, ligas y fixtures en vivo' },
];

export const ChoosePlanScreen = ({ navigation }: any) => {
  const { setGuestMode } = useAuth();

  const handleRoleSelect = (role: Role) => {
    navigation.navigate('Register', { role });
  };

  const handleGuest = () => {
    setGuestMode();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Elige tu Plan</Text>
      <Text style={styles.subtitle}>Selecciona tu perfil en SoccerMatch para comenzar</Text>

      <View style={styles.list}>
        {ROLES.map((r) => (
          <TouchableOpacity
            key={r.id}
            style={styles.card}
            onPress={() => handleRoleSelect(r.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.cardTitle}>{r.title}</Text>
            <Text style={styles.cardDesc}>{r.desc}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.guestCard} onPress={handleGuest}>
          <Text style={styles.guestTitle}>👤 Continuar como Invitado</Text>
          <Text style={styles.cardDesc}>Explora la app libremente sin crear cuenta</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: theme.spacing[6] }}>
        <Text style={styles.loginText}>
          ¿Ya tienes cuenta? <Text style={{ color: theme.colors.brand.primary, fontWeight: '700' }}>Inicia Sesión</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[6], paddingTop: theme.spacing[12] },
  title: { fontSize: 32, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 14, color: theme.colors.text.secondary, marginTop: 4, marginBottom: theme.spacing[6] },
  list: { gap: theme.spacing[3] },
  card: {
    backgroundColor: theme.colors.bg.surface,
    padding: theme.spacing[4],
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.brand,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: theme.colors.text.primary, marginBottom: 4 },
  cardDesc: { fontSize: 13, color: theme.colors.text.secondary },
  guestCard: {
    backgroundColor: theme.colors.bg.sunken,
    padding: theme.spacing[4],
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.default,
  },
  guestTitle: { fontSize: 16, fontWeight: '700', color: theme.colors.text.muted, marginBottom: 4 },
  loginText: { textAlign: 'center', color: theme.colors.text.secondary, fontSize: 14 },
});
