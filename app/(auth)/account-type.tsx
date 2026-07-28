import React, { useState } from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen, LogoSoccerMatch } from '@/components/layout';
import { Button, Text, Card, Icon, type IconName } from '@/components/ui';
import { theme } from '@/theme';
import { AUTH_ROUTES } from '@/navigation';

type AccountTypeOption = {
  id: 'jugador' | 'entrenador' | 'sede' | 'organizacion';
  title: string;
  badge: string;
  description: string;
  iconName: IconName;
  route: string;
};

const ACCOUNT_TYPES: AccountTypeOption[] = [
  {
    id: 'jugador',
    title: 'Jugador',
    badge: 'Fútbol Amateur',
    description: 'Mide tus estadísticas con FutCard, únete a partidos y encuentra equipos.',
    iconName: 'user',
    route: '/(auth)/register/player',
  },
  {
    id: 'entrenador',
    title: 'Entrenador / DT',
    badge: 'Gestión de Plantel',
    description: 'Organiza convocatorias, define la alineación táctica y gestiona tu equipo.',
    iconName: 'whistle',
    route: '/(auth)/register/player?role=coach',
  },
  {
    id: 'sede',
    title: 'Sede / Cancha',
    badge: 'Complejo Deportivo',
    description: 'Administra tus canchas, agenda de reservas, tarifas y reportes de ocupación.',
    iconName: 'map-pin',
    route: '/(auth)/register/venue',
  },
  {
    id: 'organizacion',
    title: 'Organización / Liga',
    badge: 'Ligas & Torneos',
    description: 'Gestiona campeonatos, genera fixtures, tablas de posiciones y estadísticas.',
    iconName: 'trophy',
    route: '/(auth)/register/organization',
  },
];

export default function AccountTypeScreen() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<'jugador' | 'entrenador' | 'sede' | 'organizacion'>('jugador');

  const selectedOption = ACCOUNT_TYPES.find((opt) => opt.id === selectedId) ?? ACCOUNT_TYPES[0];

  const handleContinue = () => {
    router.push(selectedOption.route as never);
  };

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <LogoSoccerMatch />
        <View style={styles.textGroup}>
          <Text variant="headline.lg" style={styles.title}>
            Elige tu tipo de cuenta
          </Text>
          <Text variant="body.md" color="secondary" style={styles.subtitle}>
            Selecciona el perfil que mejor se adapte a tu rol en SoccerMatch
          </Text>
        </View>
      </View>

      <View style={styles.cardList}>
        {ACCOUNT_TYPES.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <Pressable key={item.id} onPress={() => setSelectedId(item.id)}>
              <Card
                style={isSelected ? [styles.optionCard, styles.optionCardSelected] : styles.optionCard}
              >
                <View style={styles.cardHeader}>
                  <View style={styles.iconTitleRow}>
                    <View style={isSelected ? [styles.iconBadge, styles.iconBadgeSelected] : styles.iconBadge}>
                      <Icon name={item.iconName} size={22} color={isSelected ? theme.colors.brand.primary : theme.colors.text.secondary} />
                    </View>
                    <View style={styles.titleBadgeCol}>
                      <Text variant="headline.sm" style={isSelected ? { color: theme.colors.text.primary } : undefined}>
                        {item.title}
                      </Text>
                      <Text variant="label.sm" color="muted">
                        {item.badge}
                      </Text>
                    </View>
                  </View>

                  <View style={isSelected ? [styles.radioButton, styles.radioButtonSelected] : styles.radioButton}>
                    {isSelected ? <View style={styles.radioInner} /> : null}
                  </View>
                </View>

                <Text variant="body.sm" color="secondary" style={styles.cardDescription}>
                  {item.description}
                </Text>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Button label="Continuar con este perfil" variant="primary" block onPress={handleContinue} />

        <Pressable onPress={() => router.push(AUTH_ROUTES.LOGIN as never)} style={styles.loginLink}>
          <Text variant="body.sm" color="muted">
            ¿Ya tienes cuenta?{' '}
            <Text variant="body.sm" style={{ color: theme.colors.brand.primary, fontFamily: theme.fonts.medium }}>
              Inicia sesión
            </Text>
          </Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingVertical: theme.spacing[6],
    gap: theme.spacing[6],
  },
  header: {
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  textGroup: {
    alignItems: 'center',
    gap: theme.spacing[1],
    paddingHorizontal: theme.spacing[2],
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  cardList: {
    gap: theme.spacing[3],
  },
  optionCard: {
    borderWidth: 1.5,
    borderColor: theme.colors.border.subtle,
    backgroundColor: theme.colors.bg.surface,
    padding: theme.spacing[4],
    gap: theme.spacing[2],
  },
  optionCardSelected: {
    borderColor: theme.colors.brand.primary,
    backgroundColor: 'rgba(7, 187, 101, 0.06)',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.bg.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBadgeSelected: {
    backgroundColor: 'rgba(7, 187, 101, 0.15)',
  },
  titleBadgeCol: {
    gap: 2,
  },
  cardDescription: {
    lineHeight: 18,
  },
  radioButton: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: theme.colors.border.strong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: theme.colors.brand.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.brand.primary,
  },
  footer: {
    gap: theme.spacing[4],
    alignItems: 'center',
    marginTop: theme.spacing[2],
  },
  loginLink: {
    paddingVertical: theme.spacing[2],
  },
});
