import { useLocalSearchParams } from 'expo-router';
import { PlaceholderScreen } from '@/components/layout';

// Sub-pestaña: Fixtures del torneo [id].
export default function TournamentFixturesRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlaceholderScreen title="Fixtures" hint={`Feature: organization - fixtures del torneo ${id ?? ''}`} edges={['bottom']} />;
}
