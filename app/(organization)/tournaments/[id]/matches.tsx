import { useLocalSearchParams } from 'expo-router';
import { PlaceholderScreen } from '@/components/layout';

// Sub-pestaña: Partidos oficiales del torneo [id].
export default function TournamentMatchesRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlaceholderScreen title="Partidos" hint={`Feature: organization - partidos oficiales del torneo ${id ?? ''}`} edges={['bottom']} />;
}
