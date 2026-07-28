/**
 * Rutas del flujo de autenticación (Login, Registro, Recuperación de contraseña, Tipo de cuenta)
 */
export const AUTH_ROUTES = {
  LOGIN: '/(auth)/login',
  REGISTER: '/(auth)/register',
  ACCOUNT_TYPE: '/(auth)/account-type',
  FORGOT_PASSWORD: '/(auth)/forgot-password',
} as const;

export type AuthRoute = typeof AUTH_ROUTES[keyof typeof AUTH_ROUTES];
