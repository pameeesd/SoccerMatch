import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, TextInput } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';
import { Role } from '../../types/user';

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();

  const handleLogin = () => {
    login(
      {
        id: 'u-1',
        email: email || 'jugador@soccermatch.cl',
        username: 'CrackFutbol',
        fullName: 'Alexis Sánchez',
        role: 'player' as Role,
      },
      'token-jwt-demo'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
      <Text style={styles.subtitle}>Ingresa tus datos para acceder a tu perfil</Text>

      <TextInput
        label="Correo Electrónico"
        placeholder="usuario@soccermatch.cl"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        label="Contraseña"
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button title="Ingresar" onPress={handleLogin} style={{ marginTop: theme.spacing[4] }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas, padding: theme.spacing[6], justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 14, color: theme.colors.text.secondary, marginBottom: theme.spacing[6], marginTop: 4 },
});
