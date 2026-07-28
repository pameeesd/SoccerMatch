/**
 * SoccerMatch — Tipos Comunes Reutilizables
 */

export interface Option {
  label: string;
  value: string;
  disabled?: boolean;
}

export type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};
