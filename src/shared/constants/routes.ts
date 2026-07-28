/**
 * SoccerMatch — Constantes de Rutas de Navegación
 */

export const PUBLIC_ROUTES = {
  INDEX: '/',
  SPLASH: '/splash',
  WELCOME: '/(public)/welcome',
} as const;

export const AUTH_ROUTES = {
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  REGISTER_PLAYER: '/(auth)/register/player',
  REGISTER_VENUE: '/(auth)/register/venue',
  REGISTER_ORG: '/(auth)/register/organization',
  ACCOUNT_TYPE: '/(auth)/account-type',
  FORGOT_PASSWORD: '/(auth)/forgot-password',
  ONBOARDING: '/(auth)/onboarding',
} as const;

export const SHELL_ROUTES = {
  PLAYER: '/(player)/home',
  COACH: '/(coach)/home',
  VENUE: '/(venue)/dashboard',
  ORGANIZATION: '/(organization)/dashboard',
} as const;
