import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { theme } from '@/theme';
import { Screen } from '@/components/layout';
import { Text, Input, Chip, Button } from '@/components/ui';
import { SectionHeader } from '@/components/composite';
import { useCreateMatch } from '../hooks/useMatches';
import type { MatchType } from '../types';

const TYPES: { value: MatchType; label: string }[] = [
  { value: 'OPEN_MATCH', label: 'Pichanga' },
  { value: 'TEAM_MATCH', label: 'Entre equipos' },
  { value: 'TRAINING_MATCH', label: 'Entrenamiento' },
  { value: 'TOURNAMENT_MATCH', label: 'Torneo' },
];

/**
 * CreateMatchScreen — feature Matches.
 * Formulario base para crear un partido. Usa el mutation useCreateMatch
 * (hoy mock). Form mínimo de andamiaje; ampliar campos (rival, fecha/hora,
 * sede real) cuando se conecte el backend.
 */
export function CreateMatchScreen() {
  const router = useRouter();
  const { mutate, isPending } = useCreateMatch();
  const [type, setType] = useState<MatchType>('OPEN_MATCH');
  const [venueName, setVenueName] = useState('');

  function submit() {
    mutate(
      { type, scheduledAt: new Date().toISOString(), venueName: venueName || undefined },
      { onSuccess: () => router.back() }
    );
  }

  return (
    <Screen>
      <SectionHeader title="Nuevo partido" />

      <View style={styles.field}>
        <Text variant="label.sm" color="secondary">Tipo de partido</Text>
        <View style={styles.chips}>
          {TYPES.map((t) => (
            <Chip
              key={t.value}
              label={t.label}
              selected={type === t.value}
              onPress={() => setType(t.value)}
            />
          ))}
        </View>
      </View>

      <View style={styles.field}>
        <Input
          label="Sede (opcional)"
          placeholder="Ej. Cancha El Roble"
          value={venueName}
          onChangeText={setVenueName}
        />
      </View>

      <Button
        label="Crear partido"
        block
        loading={isPending}
        onPress={submit}
        style={styles.submit}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  field: { marginTop: theme.spacing[5], gap: theme.spacing[2] },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2] },
  submit: { marginTop: theme.spacing[8] },
});

export default CreateMatchScreen;
