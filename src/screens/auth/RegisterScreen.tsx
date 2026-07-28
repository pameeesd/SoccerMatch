import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button, TextInput } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';
import { Role } from '../../types/user';

export const RegisterScreen = ({ route }: any) => {
  const role: Role = route.params?.role || 'player';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const { login } = useAuth();

  const handleRegister = () => {
    login(
      {
        id: `u-${Date.now()}`,
        email: email || 'nuevo@soccermatch.cl',
        username: fullName.replace(/\s+/g, '').toLowerCase() || 'nuevo',
        fullName: fullName || 'Nuevo Usuario',
        role,
      },
      'token-jwt-register-demo'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registro de {role.toUpperCase()}</Text>
      <Text style={styles.subtitle}>Crea tu cuenta oficial en SoccerMatch</Text>

      <TextInput label="Nombre Completo" placeholder="Ej: Juan Pérez" value={fullName} onChangeText={setFullName} />
      <TextInput label="Correo Electrónico" placeholder="juan@email.com" value={email} onChangeText={setEmail} />

      <Button title="Crear Cuenta y Comenzar" onPress={handleRegister} style={{ marginTop: theme.spacing[4] }} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas, padding: theme.spacing[6], justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 14, color: theme.colors.text.secondary, marginBottom: theme.spacing[6], marginTop: 4 },
});
