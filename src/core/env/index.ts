/**
 * SoccerMatch Core — Carga y Validación de Variables de Entorno
 */

export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'https://soccermaster-api.onrender.com',
  enableAnalytics: process.env.EXPO_PUBLIC_ENABLE_ANALYTICS === 'true',
  enableMockData: process.env.EXPO_PUBLIC_ENABLE_MOCK === 'true',
};
