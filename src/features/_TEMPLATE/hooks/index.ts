/**
 * Hooks del feature. Envuelven la capa api/ con React Query (cache, estados,
 * invalidación). Las pantallas consumen estos hooks, nunca api/ directo.
 */
import { useQuery } from '@tanstack/react-query';
import { fetchExamples } from '../api';

const keys = { all: ['examples'] as const };

export function useExamples() {
  return useQuery({ queryKey: keys.all, queryFn: fetchExamples });
}
