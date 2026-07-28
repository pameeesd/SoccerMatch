import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Card, Button } from '../../components';
import { theme } from '../../theme/theme';

export const MatchRatingsScreen = () => {
  const [ratings, setRatings] = useState<{ [key: string]: number }>({
    'player-1': 5,
    'player-2': 4,
  });

  const setRatingForPlayer = (id: string, score: number) => {
    setRatings({ ...ratings, [id]: score });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Calificaciones Post-Partido ⭐</Text>
      <Text style={styles.subtitle}>Evalúa a tus compañeros y rivales para calcular su reputación Fair Play.</Text>

      <Card style={{ marginTop: theme.spacing[3] }}>
        <Text style={styles.playerName}>1. Alexis Sánchez (Delantero)</Text>
        <Text style={styles.rateLabel}>Evaluación Fair Play & Nivel Deportivo:</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRatingForPlayer('player-1', star)}>
              <Text style={styles.starIcon}>{star <= (ratings['player-1'] || 0) ? '⭐' : '☆'}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Card style={{ marginTop: theme.spacing[3] }}>
        <Text style={styles.playerName}>2. Arturo Vidal (Mediocampista)</Text>
        <Text style={styles.rateLabel}>Evaluación Fair Play & Nivel Deportivo:</Text>
        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((star) => (
            <TouchableOpacity key={star} onPress={() => setRatingForPlayer('player-2', star)}>
              <Text style={styles.starIcon}>{star <= (ratings['player-2'] || 0) ? '⭐' : '☆'}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Button title="Enviar Calificaciones" style={{ marginTop: theme.spacing[6] }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.bg.canvas },
  content: { padding: theme.spacing[4], paddingTop: theme.spacing[10] },
  title: { fontSize: 22, fontWeight: '800', color: theme.colors.text.primary },
  subtitle: { fontSize: 13, color: theme.colors.text.secondary, marginTop: 4 },
  playerName: { fontSize: 16, fontWeight: '700', color: theme.colors.text.primary },
  rateLabel: { fontSize: 12, color: theme.colors.brand.primary, marginTop: 6, fontWeight: '600' },
  starsRow: { flexDirection: 'row', gap: theme.spacing[3], marginTop: theme.spacing[2] },
  starIcon: { fontSize: 28 },
});
