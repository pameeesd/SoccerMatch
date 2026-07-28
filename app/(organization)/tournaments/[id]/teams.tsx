import { useLocalSearchParams } from 'expo-router';
import { PlaceholderScreen } from '@/components/layout';

// Sub-pestaña: Equipos inscritos en el torneo [id].
export default function TournamentTeamsRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <PlaceholderScreen title="Equipos" hint={`Feature: teams - equipos inscritos en el torneo ${id ?? ''}`} edges={['bottom']} />;
}
