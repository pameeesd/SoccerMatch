import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { FutCard } from '../../components';
import { theme } from '../../theme/theme';
import { useAuth } from '../../data/AuthContext';

export const PlayerProfileScreen = () => {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ficha Técnica de Jugador</Text>
      <Text style={styles.sub}>{user?.fullName || 'Alexis Sánchez'}</Text>

      <View style={{ alignItems: 'center', marginVertical: theme.spacing[6] }}>
        <FutCard
          rating={88}
          position="DC / EI"
          name={user?.username || 'CRACK'}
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
  title: { fontSize: 24, fontWeight: '800', color: theme.colors.text.primary, textAlign: 'center' },
  sub: { fontSize: 14, color: theme.colors.brand.primary, textAlign: 'center', marginTop: 4, fontWeight: '600' },
});
