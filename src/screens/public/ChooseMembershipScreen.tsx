import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';

import { MembershipList } from '@/components/membership/MembershipList';
import { useMembership } from '@/features/membership';
import { theme } from '@/theme';

export function ChooseMembershipScreen() {
  const router = useRouter();
  const { plans, selectedPlanId, selectPlan } = useMembership();

  const handleContinue = () => {
    // Al elegir un plan (incluido Invitado), redirigir al registro Sign Up
    router.push('/(public)/register' as any);
  };

  return (
    <Screen scroll={false}>
      <TopAppBar leftAction="back" rightActions={[]} onBackPress={() => router.back()} />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text variant="display.md" style={styles.title}>
              Únete a SoccerMatch
            </Text>
            <Text variant="body.sm" color="muted">
              Elige cómo quieres usar la app
            </Text>
          </View>

          {/* Lista de 5 Planes (Jugador, Entrenador, Sede, Organización, Invitado) */}
          <MembershipList
            plans={plans}
            selectedId={selectedPlanId}
            onSelect={selectPlan}
          />

          {/* Único Botón de Acción */}
          <View style={styles.actions}>
            <Button
              label="Unirme"
              variant="primary"
              size="lg"
              onPress={handleContinue}
              style={styles.joinButton}
            />
          </View>
        </PageContainer>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  container: {
    paddingTop: theme.spacing[2],
    gap: theme.spacing[4],
  },
  header: {
    gap: 4,
  },
  title: {
    color: theme.colors.text.primary,
    fontWeight: '700',
  },
  actions: {
    marginTop: theme.spacing[4],
  },
  joinButton: {
    backgroundColor: theme.colors.brand.primary,
    borderRadius: theme.radius.pill,
  },
});

export default ChooseMembershipScreen;
