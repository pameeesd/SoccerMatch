import React from 'react';
import { Badge } from '@/components/ui';
import type { MatchStatus } from '@/types';

/** Mapea el estado del partido al Badge del DS (label + tono + dot). */
const MAP: Record<MatchStatus, { label: string; tone: React.ComponentProps<typeof Badge>['tone']; dot?: boolean }> = {
  draft: { label: 'Borrador', tone: 'neutral' },
  ready: { label: 'Programado', tone: 'info' },
  live: { label: 'EN VIVO', tone: 'live', dot: true },
  halftime: { label: 'Entretiempo', tone: 'warning' },
  finished: { label: 'Finalizado', tone: 'neutral' },
  closed: { label: 'Cerrado', tone: 'neutral' },
  cancelled: { label: 'Cancelado', tone: 'danger' },
  suspended: { label: 'Suspendido', tone: 'warning' },
};

export function MatchStatusBadge({ status }: { status: MatchStatus }) {
  const m = MAP[status];
  return <Badge label={m.label} tone={m.tone} dot={m.dot} />;
}
export default MatchStatusBadge;
