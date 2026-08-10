import type { MembershipPlan } from '../types/membership.types';

export const MOCK_MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'player',
    icon: 'ball-football',
    title: 'Jugador',
    description: 'Juega, crea partidos y sube de nivel',
    badge: 'POPULAR',
  },
  {
    id: 'coach',
    icon: 'whistle',
    title: 'Entrenador',
    description: 'Dirige tu equipo y entrenamientos',
  },
  {
    id: 'venue',
    icon: 'grid',
    title: 'Sede',
    description: 'Publica canchas y recibe reservas',
  },
  {
    id: 'organization',
    icon: 'trophy',
    title: 'Organización',
    description: 'Crea torneos y valida resultados',
  },
  {
    id: 'guest',
    icon: 'person',
    title: 'Invitado',
    description: 'Explora partidos, sedes y torneos en modo consulta',
  },
];
