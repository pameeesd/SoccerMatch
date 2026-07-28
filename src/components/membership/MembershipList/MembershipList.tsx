import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MembershipCard, type MembershipCardProps } from '../MembershipCard/MembershipCard';
import type { IconName } from '@/components/ui/Icon';
import { theme } from '@/theme';

export interface MembershipPlanData {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  badge?: string;
}

export interface MembershipListProps {
  plans: MembershipPlanData[];
  selectedId?: string;
  onSelect(id: string): void;
}

/**
 * MembershipList — Lista vertical contenedora de tarjetas de membresía/plan.
 */
export function MembershipList({ plans, selectedId, onSelect }: MembershipListProps) {
  return (
    <View style={styles.container}>
      {plans.map((plan) => (
        <MembershipCard
          key={plan.id}
          icon={plan.icon}
          title={plan.title}
          description={plan.description}
          badge={plan.badge}
          selected={selectedId === plan.id}
          onPress={() => onSelect(plan.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing[2],
    marginVertical: theme.spacing[3],
  },
});

export default MembershipList;
