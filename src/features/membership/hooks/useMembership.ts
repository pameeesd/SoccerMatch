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

  const join = useCallback(() => {
    const isGuestRole = selectedPlanId === 'guest';
    const selectedRole = isGuestRole ? 'invitado' : 'jugador';

    useSessionStore.getState().setSession({
      token: `demo-token-${selectedPlanId}`,
      user: {
        id: `user-${selectedPlanId}`,
        displayName: 'Pamela Salas',
        email: 'pamela@soccermatch.com',
      },
      role: selectedRole as any,
    });

    if (isGuestRole) {
      router.replace('/(guest)/home' as any);
    } else {
      router.replace('/(player)/home' as any);
    }
  }, [selectedPlanId, router]);

  const continueAsGuest = useCallback(() => {
    // Para retrocompatibilidad
    setSelectedPlanId('guest');
    join();
  }, [join]);

  return {
    plans,
    selectedPlanId,
    selectPlan,
    continueAsGuest,
    join,
  };
}

export default useMembership;
