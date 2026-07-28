import { MatchListScreen } from '@/features/matches';

// Ruta: /(coach)/matches — mismo feature que jugador, con su propia ruta base.
export default function CoachMatchesIndexRoute() {
  return <MatchListScreen basePath="/(coach)/matches" />;
}
