/**
 * Rutas públicas de la aplicación (Splash, Welcome, etc.)
 */
export const PUBLIC_ROUTES = {
  INDEX: '/',
  SPLASH: '/splash',
  WELCOME: '/(public)/welcome',
} as const;

export type PublicRoute = typeof PUBLIC_ROUTES[keyof typeof PUBLIC_ROUTES];
