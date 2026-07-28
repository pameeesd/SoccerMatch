import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useSessionStore } from '@/stores/session.store';
import { useAuthStore } from '@/stores/useAuthStore';
import { PUBLIC_ROUTES } from '@/navigation';
import {
  MOCK_USER_PROFILE,
  MOCK_ACCOUNT_SETTINGS,
  MOCK_NOTIFICATION_SETTINGS,
  MOCK_GENERAL_SETTINGS,
} from '../mock/settings.mock';
import type { ToggleSettingData } from '../types/settings.types';

/**
 * Hook de lógica para la pantalla de Configuración.
 * Maneja el estado de notificaciones y la acción de Logout unificada.
 */
export function useSettings() {
  const router = useRouter();
  const [profile] = useState(MOCK_USER_PROFILE);
  const [accountSettings] = useState(MOCK_ACCOUNT_SETTINGS);
  const [notifications, setNotifications] = useState<ToggleSettingData[]>(
    MOCK_NOTIFICATION_SETTINGS
  );
  const [generalSettings] = useState(MOCK_GENERAL_SETTINGS);
  const [isLoading] = useState(false);
  const [isError] = useState(false);

  const toggleNotification = useCallback((id: string, value: boolean) => {
    setNotifications((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item))
    );
  }, []);

  const logout = useCallback(() => {
    // 1. Limpia el estado de sesión persistido
    useSessionStore.getState().clear();

    // 2. Notifica al store principal de autenticación
    useAuthStore.getState().signOut();

    // 3. Redirige limpiamente al punto de entrada público
    router.replace(PUBLIC_ROUTES.WELCOME as any);
  }, [router]);

  return {
    profile,
    accountSettings,
    notifications,
    generalSettings,
    isLoading,
    isError,
    toggleNotification,
    logout,
  };
}

export default useSettings;
