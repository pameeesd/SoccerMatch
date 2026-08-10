import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

import { Screen } from '@/components/layout/Screen';
import { PageContainer } from '@/components/layout/PageContainer';
import { TopAppBar } from '@/components/navigation/TopAppBar';
import { BottomNavigation, type BottomTab } from '@/components/navigation/BottomNavigation';

import { ProfileSummaryCard } from '@/components/profile/ProfileSummaryCard';
import { SettingsSection } from '@/components/lists/SettingsSection';
import { SettingsItem } from '@/components/lists/SettingsItem';
import { ToggleItem } from '@/components/lists/ToggleItem';
import { DangerAction } from '@/components/lists/DangerAction';

import { useSettings } from '@/features/settings';
import type { UserMode } from '@/shared/types/capabilities';
import { theme } from '@/theme';

export interface SettingsScreenProps {
  mode?: UserMode;
}

/**
 * SettingsScreen (Configuración) — Pantalla de Ajustes y Perfil.
 * Soporta modo 'player' (por defecto) y modo 'guest' (ProfileSummaryCard con rol INVITADO).
 */
export function SettingsScreen({ mode = 'player' }: SettingsScreenProps) {
  const router = useRouter();
  const {
    profile,
    accountSettings,
    notifications,
    generalSettings,
    toggleNotification,
    logout,
  } = useSettings();

  const isGuest = mode === 'guest';

  const handleTabChange = (tab: BottomTab) => {
    if (tab === 'profile') return;
    const prefix = isGuest ? '/(guest)' : '/(player)';
    router.replace(`${prefix}/${tab}` as any);
  };

  return (
    <Screen scroll={false}>
      {/* 1. Header con botón de volver y título */}
      <TopAppBar
        leftAction="back"
        title="Configuración"
        rightActions={[]}
        onBackPress={() => router.back()}
      />

      {/* 2. Área desplazable de opciones */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <PageContainer>
          {/* Tarjeta de Resumen de Perfil (Role 'INVITADO' si isGuest) */}
          <ProfileSummaryCard
            name={profile.name}
            role={isGuest ? 'INVITADO' : profile.role}
          />

          {/* Sección CUENTA */}
          <SettingsSection title={accountSettings.title}>
            {accountSettings.items.map((item, index) => (
              <SettingsItem
                key={item.id}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                value={item.value}
                showDivider={index < accountSettings.items.length - 1}
              />
            ))}
          </SettingsSection>

          {/* Sección NOTIFICACIONES */}
          <SettingsSection title="NOTIFICACIONES">
            {notifications.map((item, index) => (
              <ToggleItem
                key={item.id}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                value={item.value}
                onChange={(val) => toggleNotification(item.id, val)}
                showDivider={index < notifications.length - 1}
              />
            ))}
          </SettingsSection>

          {/* Sección GENERAL */}
          <SettingsSection title={generalSettings.title}>
            {generalSettings.items.map((item, index) => (
              <SettingsItem
                key={item.id}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                value={item.value}
                showDivider={index < generalSettings.items.length - 1}
              />
            ))}
          </SettingsSection>

          {/* Acción Destructiva: Cerrar sesión */}
          <DangerAction label="Cerrar sesión" onPress={logout} />
        </PageContainer>
      </ScrollView>

      {/* 3. Navegación Inferior Fija */}
      <BottomNavigation activeTab="profile" onChange={handleTabChange} />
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
});

export default SettingsScreen;
