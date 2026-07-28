import { QueryClient } from '@tanstack/react-query';

/**
 * TanStack Query — manejo de estado de servidor (recomendado).
 * Decisión de stack de datos: pendiente de confirmación de Luis. Si se
 * descarta, se remueve este provider sin tocar las features (los hooks de
 * data viven en cada feature/api).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
  },
});
