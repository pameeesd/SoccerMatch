import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../common/Button';
import { theme } from '../../theme/theme';

interface GuestGateProps {
  title?: string;
  subtitle?: string;
  onRegisterPress?: () => void;
}

export const GuestGate: React.FC<GuestGateProps> = ({
  title = '⚽ ¡Únete a SoccerMatch!',
  subtitle = 'Crea tu cuenta o inicia sesión para reservar canchas, unirte a partidos y competir en ligas.',
  onRegisterPress = () => {},
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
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
    marginVertical: theme.spacing[4],
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing[4],
    lineHeight: 18,
  },
});
