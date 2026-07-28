import { useState, useCallback } from 'react';
import {
  MOCK_SCHEDULED_MATCHES,
  MOCK_UPCOMING_MATCHES,
  MOCK_RECRUITING_MATCHES,
} from '../mock/matches.mock';

/**
 * Hook de lógica para la pantalla de Partidos (Jugador).
 * Maneja el estado de disponibilidad y expone la información de partidos mock.
 */
export function useMatches() {
  const [available, setAvailable] = useState(true);
  const [scheduledMatches] = useState(MOCK_SCHEDULED_MATCHES);
  const [upcomingMatches] = useState(MOCK_UPCOMING_MATCHES);
  const [recruitingMatches] = useState(MOCK_RECRUITING_MATCHES);
  const [isLoading] = useState(false);
  const [isError] = useState(false);

  const toggleAvailability = useCallback((val: boolean) => {
    setAvailable(val);
  }, []);

  return {
    available,
    toggleAvailability,
    scheduledMatches,
    upcomingMatches,
    recruitingMatches,
    isLoading,
    isError,
  };
}

export default useMatches;
