/**
 * Tipos del feature. Proyecciones que consume la UI (no las tablas crudas).
 * Importa enums compartidos desde '@/types' y define aquí los modelos propios.
 */
import type { ID } from '@/types';

export type Example = {
  id: ID;
  name: string;
};
