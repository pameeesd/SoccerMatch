import Constants from 'expo-constants';

/**
 * Config en runtime. La URL de la API se lee de extra/env (EAS) con fallback
 * a localhost para dev. Definir API_URL en app.config / eas.json por entorno.
 */
export const API_URL: string =
  (Constants.expoConfig?.extra?.apiUrl as string) ?? 'http://localhost:3000';

export const STORAGE_KEYS = {
  session: 'sm.session',
} as const;

export * from './app';
