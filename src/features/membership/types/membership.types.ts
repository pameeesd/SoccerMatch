import type { MembershipPlanData } from '@/components/membership/MembershipList';
import type { UserMode } from '@/shared/types/capabilities';

export type MembershipPlan = MembershipPlanData;

export interface GuestState {
  isGuest: boolean;
  selectedPlanId: string;
}

export interface UpgradeOption {
  mode: UserMode;
  plan: MembershipPlan;
}
