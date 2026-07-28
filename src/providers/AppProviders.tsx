import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/lib';
import { SessionProvider } from './SessionProvider';

/**
 * AppProviders — único punto donde se componen los providers globales.
 * Orden: SafeArea (layout) > Query (datos servidor) > Session (auth).
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <SessionProvider>{children}</SessionProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

export default AppProviders;
