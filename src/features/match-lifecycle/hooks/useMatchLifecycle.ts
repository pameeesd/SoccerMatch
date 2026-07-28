import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import {
  MOCK_MATCH_LOBBY,
  MOCK_LIVE_MATCH,
  MOCK_MATCH_RESULT,
} from '../mock/match-lifecycle.mock';
import type { MatchType } from '../types/match-lifecycle.types';

/**
 * Hook desacoplado de lógica de negocio para el Ciclo de Vida del Partido.
 * Maneja la navegación fluida entre Crear -> Sala -> En Vivo -> Resultado.
 */
export function useMatchLifecycle() {
  const router = useRouter();
  const [matchType, setMatchType] = useState<MatchType>('open');
  const [sportMode, setSportMode] = useState('Fútbol 5');
  const [dateTimeText] = useState('Sáb 14, 20:00');
  const [venueText] = useState('Por definir');
  const [invitedPlayersText] = useState('3 seleccionados');
  const [matchmakingEnabled, setMatchmakingEnabled] = useState(true);

  const [lobby] = useState(MOCK_MATCH_LOBBY);
  const [liveMatch] = useState(MOCK_LIVE_MATCH);
  const [result] = useState(MOCK_MATCH_RESULT);

  const createMatch = useCallback(() => {
    router.push('/(player)/matches/lobby' as any);
  }, [router]);

  const startMatch = useCallback(() => {
    router.push('/(player)/matches/live' as any);
  }, [router]);

  const finishMatch = useCallback(() => {
    router.push('/(player)/matches/result' as any);
  }, [router]);

  return {
    matchType,
    setMatchType,
    sportMode,
    setSportMode,
    dateTimeText,
    venueText,
    invitedPlayersText,
    matchmakingEnabled,
    setMatchmakingEnabled,
    lobby,
    liveMatch,
    result,
    createMatch,
    startMatch,
    finishMatch,
  };
}

export default useMatchLifecycle;
