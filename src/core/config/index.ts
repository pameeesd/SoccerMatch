/**
 * SoccerMatch Core — Configuración Global
 */

export const CORE_CONFIG = {
  ENVIRONMENT: process.env.NODE_ENV ?? 'development',
  IS_DEV: process.env.NODE_ENV === 'development',
  API_BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'https://soccermaster-api.onrender.com',
  DEFAULT_LANGUAGE: 'es',
} as const;
