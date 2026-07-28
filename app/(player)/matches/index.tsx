import { MatchListScreen } from '@/features/matches';

// Ruta: /(player)/matches — lista de partidos. La lógica vive en el feature.
export default function MatchesIndexRoute() {
  return <MatchListScreen basePath="/(player)/matches" />;
}
