import React from 'react';
import { Badge } from '@/components/ui/Badge';

export type MatchStatusType = 'live' | 'finished' | 'upcoming' | 'recruiting' | 'cancelled';

export interface MatchStatusBadgeProps {
  status: MatchStatusType;
}

const BADGE_CONFIG: Record<MatchStatusType, { label: string; tone: React.ComponentProps<typeof Badge>['tone'] }> = {
  live: { label: 'EN VIVO', tone: 'live' },
  finished: { label: 'FINALIZADO', tone: 'neutral' },
  upcoming: { label: 'PRÓXIMO', tone: 'info' },
  recruiting: { label: 'BUSCANDO JUGADORES', tone: 'warning' },
  cancelled: { label: 'CANCELADO', tone: 'danger' },
};

/**
 * MatchStatusBadge — Badge de estado del partido (EN VIVO, FINALIZADO, PRÓXIMO, BUSCANDO JUGADORES, CANCELADO).
 */
export function MatchStatusBadge({ status }: MatchStatusBadgeProps) {
  const config = BADGE_CONFIG[status] ?? BADGE_CONFIG.upcoming;
  return <Badge label={config.label} tone={config.tone} />;
}

export default MatchStatusBadge;
