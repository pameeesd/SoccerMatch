import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../common/Button';
import { theme } from '../../theme/theme';

interface GuestGateProps {
  onRegisterPress: () => void;
}

export const GuestGate: React.FC<GuestGateProps> = ({ onRegisterPress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚽ ¡Únete a SoccerMatch!</Text>
      <Text style={styles.subtitle}>
        Crea tu cuenta o inicia sesión para reservar canchas, unirte a partidos y competir en ligas.
      </Text>
      <Button title="Elegir Perfil y Registrarse" onPress={onRegisterPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.bg.surface,
    padding: theme.spacing[6],
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.brand,
    alignItems: 'center',
    margin: theme.spacing[4],
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing[4],
    lineHeight: 20,
  },
});
