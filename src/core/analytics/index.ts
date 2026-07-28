/**
 * SoccerMatch Core — Integración de Analíticas y Rastreo de Eventos
 */

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (process.env.NODE_ENV !== 'production') {
    // eslint-disable-next-line no-console
    console.log(`[ANALYTICS] ${eventName}`, params);
  }
}

export function trackScreenView(screenName: string) {
  trackEvent('screen_view', { screen_name: screenName });
}
