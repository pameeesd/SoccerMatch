import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchMatches, fetchMatch, createMatch, type CreateMatchInput } from '../api/matches.api';

const keys = {
  all: ['matches'] as const,
  detail: (id: string) => ['matches', id] as const,
};

export function useMatches() {
  return useQuery({ queryKey: keys.all, queryFn: fetchMatches });
}

export function useMatch(id: string) {
  return useQuery({ queryKey: keys.detail(id), queryFn: () => fetchMatch(id), enabled: !!id });
}

export function useCreateMatch() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateMatchInput) => createMatch(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.all }),
  });
}
