/**
 * Capa de datos del feature. SOLO acceso a red (fetch vía '@/lib/api').
 * No pongas lógica de React aquí. Mantén las firmas estables: primero
 * devuelve mock y luego cambia el cuerpo por la llamada real sin tocar hooks.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { api } from '@/lib/api';
import type { Example } from '../types';

const MOCK: Example[] = [{ id: '1', name: 'Ejemplo' }];

export async function fetchExamples(): Promise<Example[]> {
  // return api.get<Example[]>('/examples');
  return new Promise((res) => setTimeout(() => res(MOCK), 200));
}
