import { useLocalSearchParams } from 'expo-router';
import { MatchDetailScreen } from '@/features/matches';

// Ruta: /(coach)/matches/[id] — detalle de un partido.
export default function CoachMatchDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MatchDetailScreen id={id} />;
}
