import { useLocalSearchParams } from 'expo-router';
import { PlaceholderScreen } from '@/components/layout';

// Sub-pestaña: Tabla / standings del torneo [id].
export default function TournamentStandingsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlaceholderScreen title="Tabla" hint={`Feature: organization - standings del torneo ${id ?? ''}`} edges={['bottom']} />;
}
