import { useLocalSearchParams } from 'expo-router';
import { MatchDetailScreen } from '@/features/matches';

// Ruta: /(player)/matches/[id] — detalle de un partido.
export default function MatchDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <MatchDetailScreen id={id} />;
}
