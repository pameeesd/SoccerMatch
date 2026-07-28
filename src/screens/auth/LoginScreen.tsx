import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button, TextInput } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';
import { Role } from '../../types/user';

export const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, setGuestMode } = useAuth();

  const handleRoleLogin = (role: Role, name: string, defaultEmail: string) => {
    login(
      {
        id: `u-${role}`,
        email: email || defaultEmail,
        username: name.replace(/\s+/g, ''),
        fullName: name,
        role: role,
      },
      'token-jwt-demo'
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión ⚽</Text>
      <Text style={styles.subtitle}>Selecciona un perfil de prueba para entrar directo:</Text>

      {/* Selector Rápido de 5 Roles */}
      <View style={styles.roleGrid}>
        <TouchableOpacity
          style={styles.roleBtn}
          onPress={() => handleRoleLogin('player', 'Alexis Sánchez', 'jugador@soccermatch.cl')}
        >
          <Text style={styles.roleBtnText}>⚽ Modo Jugador</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleBtn}
          onPress={() => handleRoleLogin('coach', 'Ricardo Gareca', 'entrenador@soccermatch.cl')}
        >
          <Text style={styles.roleBtnText}>📋 Modo Entrenador</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleBtn}
          onPress={() => handleRoleLogin('venue', 'Don Bosco Complejo', 'sede@soccermatch.cl')}
        >
          <Text style={styles.roleBtnText}>🏟️ Modo Sede</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.roleBtn}
          onPress={() => handleRoleLogin('organization', 'Asociación Biobío', 'organizacion@soccermatch.cl')}
        >
          <Text style={styles.roleBtnText}>🏆 Modo Organización</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.roleBtn, { borderColor: theme.colors.text.muted }]}
          onPress={setGuestMode}
        >
          <Text style={styles.roleBtnText}>👤 Modo Invitado</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.orText}>— o ingresa con credenciales —</Text>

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

      <Button
        title="Ingresar"
        onPress={() => handleRoleLogin('player', 'Alexis Sánchez', 'jugador@soccermatch.cl')}
        style={{ marginTop: theme.spacing[4] }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas, padding: theme.spacing[6], justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 13, color: theme.colors.text.secondary, marginBottom: theme.spacing[4], marginTop: 4 },
  roleGrid: { gap: theme.spacing[2], marginBottom: theme.spacing[4] },
  roleBtn: {
    backgroundColor: theme.colors.bg.surface,
    padding: theme.spacing[3],
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.brand.primary,
    alignItems: 'center',
  },
  roleBtnText: { color: theme.colors.text.primary, fontWeight: '700', fontSize: 14 },
  orText: { textTransform: 'uppercase', fontSize: 11, color: theme.colors.text.muted, textAlign: 'center', marginVertical: theme.spacing[3] },
});
