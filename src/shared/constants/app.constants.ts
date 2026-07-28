/**
/**
 * SoccerMatch — Constantes Globales de la Aplicación
 */

export const APP_CONFIG = {
  NAME: 'SoccerMatch',
  VERSION: '0.1.0',
  COUNTRY: 'Chile',
  CURRENCY_SYMBOL: '$',
  DEFAULT_LOCALE: 'es-CL',
  API_TIMEOUT: 15000,
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@soccermatch/auth_token',
  USER_SESSION: '@soccermatch/user_session',
  ACTIVE_ROLE: '@soccermatch/active_role',
  THEME_MODE: '@soccermatch/theme_mode',
} as const;

export const ROLES = {
  JUGADOR: 'jugador',
  ENTRENADOR: 'entrenador',
  SEDE: 'sede',
  ORGANIZACION: 'organizacion',
  INVITADO: 'invitado',
} as const;
