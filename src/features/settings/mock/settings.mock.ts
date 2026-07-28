import type { SettingsGroupData, ToggleSettingData, UserProfileData } from '../types/settings.types';

export const MOCK_USER_PROFILE: UserProfileData = {
  name: 'Pamela Salas',
  role: 'Jugador',
};

export const MOCK_ACCOUNT_SETTINGS: SettingsGroupData = {
  id: 'account',
  title: 'CUENTA',
  items: [
    { id: 'edit-profile', icon: 'user', title: 'Editar perfil' },
    { id: 'manage-plan', icon: 'trophy', title: 'Administrar plan' },
    { id: 'privacy-security', icon: 'lock', title: 'Privacidad y seguridad' },
    { id: 'favorites', icon: 'star', title: 'Favoritos' },
  ],
};

export const MOCK_NOTIFICATION_SETTINGS: ToggleSettingData[] = [
  { id: 'push', icon: 'bell', title: 'Notificaciones push', value: true },
  { id: 'email', icon: 'info-circle', title: 'Resúmenes por correo', value: false },
];

export const MOCK_GENERAL_SETTINGS: SettingsGroupData = {
  id: 'general',
  title: 'GENERAL',
  items: [
    { id: 'language', icon: 'info-circle', title: 'Idioma', value: 'Español' },
    { id: 'about', icon: 'info-circle', title: 'Acerca de', value: 'v1.0' },
  ],
};
