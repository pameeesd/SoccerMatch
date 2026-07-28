/**
 * Rutas del flujo de autenticación (Login, Registro, Recuperación de contraseña, Tipo de cuenta)
 */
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

export type AuthRoute = typeof AUTH_ROUTES[keyof typeof AUTH_ROUTES];
