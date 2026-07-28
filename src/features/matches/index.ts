/**
 * Feature: Matches (dominio Match)
 * -------------------------------------------------------------------------
 * Punto de entrada público del feature. Las rutas de app/ importan SOLO desde
 * aquí (no desde archivos internos), p. ej.:
 *   import { MatchListScreen } from '@/features/matches';
 */
export * from './types';
export * from './hooks/useMatches';
export * from './components/MatchStatusBadge';
export * from './screens/MatchListScreen';
export * from './screens/MatchDetailScreen';
export * from './screens/CreateMatchScreen';
