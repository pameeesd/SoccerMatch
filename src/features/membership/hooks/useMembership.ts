import { useState, useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useSessionStore } from '@/stores/session.store';
import { MOCK_MEMBERSHIP_PLANS } from '../mock/membership.mock';

export function useMembership() {
  const router = useRouter();
  const [plans] = useState(MOCK_MEMBERSHIP_PLANS);
  const [selectedPlanId, setSelectedPlanId] = useState('player');

  const selectPlan = useCallback((id: string) => {
    setSelectedPlanId(id);
  }, []);

  const continueAsGuest = useCallback(() => {
    // Configurar sesión temporal como invitado
    useSessionStore.getState().clear();
    router.replace('/(guest)/home' as any);
  }, [router]);

  const join = useCallback(() => {
    // Redirigir según el plan seleccionado
    const selectedRole = selectedPlanId === 'player' ? 'jugador' : 'invitado';
    useSessionStore.getState().setSession({
      token: 'demo-token',
      user: {
        id: 'user-1',
        displayName: 'Pamela Salas',
        email: 'pamela@soccermatch.com',
      },
      role: selectedRole as any,
    });

    if (selectedPlanId === 'player') {
      router.replace('/(player)/home' as any);
    } else {
      router.replace('/(guest)/home' as any);
    }
  }, [selectedPlanId, router]);

  return {
    plans,
    selectedPlanId,
    selectPlan,
    continueAsGuest,
    join,
  };
}

export default useMembership;
