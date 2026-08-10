import { useEffect, useCallback } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';

/**
 * -------------------------------------------------------------------------
 * 1. CONFIGURACIÓN (SplashConfig)
 * -------------------------------------------------------------------------
 * Todos los parámetros, métricas, escalas y duraciones viven exclusivamente aquí.
 */
export const SplashConfig = {
  BALL_DURATION: 1200,
  BALL_FADE: 300,
  BALL_OFFSET: 40,
  BALL_START_SCALE: 0.55,
  BALL_END_SCALE: 1.0,
  BALL_OVERSHOOT_SCALE: 1.03,
  BALL_START_ROTATION: -30,
  BALL_END_ROTATION: 360,
  LOGO_DELAY: 900,
  LOGO_DURATION: 500,
  NAVIGATION_DELAY: 2400,
} as const;

/** Curva Bézier personalizada premium (estilo Nike / Airbnb / Duolingo) */
export const SPLASH_BEZIER_EASING = Easing.bezier(0.22, 1, 0.36, 1);

/** Curva suave para el Fade In del Logo */
export const SPLASH_CUBIC_EASING = Easing.out(Easing.cubic);

/**
 * -------------------------------------------------------------------------
 * 2. LÓGICA DE ANIMACIÓN (Hooks desacoplados de la UI)
 * -------------------------------------------------------------------------
 */

/**
 * Hook de animación para la Pelota (SplashBall).
 * Toda la creación de SharedValues, secuencias, delays y Easing Bézier reside aquí.
 */
export function useSplashBallAnimation() {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue<number>(SplashConfig.BALL_OFFSET);
  const scale = useSharedValue<number>(SplashConfig.BALL_START_SCALE);
  const rotation = useSharedValue<number>(SplashConfig.BALL_START_ROTATION);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    // eslint-disable-next-line no-console
    console.log('Ball animation started');

    // Fase 1: Fade In (0ms -> 300ms)
    opacity.value = withTiming(1, {
      duration: SplashConfig.BALL_FADE,
      easing: SPLASH_BEZIER_EASING,
    });

    // Fase 2: TranslateY 40 -> 0 (300ms -> 1200ms)
    const animDuration = SplashConfig.BALL_DURATION - SplashConfig.BALL_FADE;
    translateY.value = withDelay(
      SplashConfig.BALL_FADE,
      withTiming(0, {
        duration: animDuration,
        easing: SPLASH_BEZIER_EASING,
      })
    );

    // Fase 3: Escalado progresivo con micro-asentamiento (0.55 -> 0.72 -> 0.90 -> 1.03 -> 1.00)
    scale.value = withSequence(
      withTiming(0.72, { duration: 300, easing: SPLASH_BEZIER_EASING }),
      withTiming(0.90, { duration: 350, easing: SPLASH_BEZIER_EASING }),
      withTiming(SplashConfig.BALL_OVERSHOOT_SCALE, {
        duration: 350,
        easing: SPLASH_BEZIER_EASING,
      }),
      withTiming(SplashConfig.BALL_END_SCALE, {
        duration: 200,
        easing: SPLASH_BEZIER_EASING,
      })
    );

    // Fase 4: Rotación (-30° -> 360° en 1200ms con desaceleración Bézier)
    rotation.value = withTiming(SplashConfig.BALL_END_ROTATION, {
      duration: SplashConfig.BALL_DURATION,
      easing: SPLASH_BEZIER_EASING,
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  return { animatedStyle };
}

/**
 * Hook de animación para el Logo (SplashLogo).
 * Realiza exclusivamente un Fade In suave (0 -> 1) a los 900ms.
 */
export function useSplashLogoAnimation() {
  const opacity = useSharedValue(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    // eslint-disable-next-line no-console
    console.log('Logo animation started');

    opacity.value = withDelay(
      SplashConfig.LOGO_DELAY,
      withTiming(1, {
        duration: SplashConfig.LOGO_DURATION,
        easing: SPLASH_CUBIC_EASING,
      })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return { animatedStyle };
}

/**
 * Hook de navegación temporizada para el SplashScreen.
 */
export function useSplashTrigger(onComplete: () => void) {
  const handleComplete = useCallback(() => {
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleComplete();
    }, SplashConfig.NAVIGATION_DELAY);

    return () => clearTimeout(timer);
  }, [handleComplete]);
}

export const useSplashAnimation = useSplashTrigger;
export const useSplashNavigation = useSplashTrigger;

export default SplashConfig;
