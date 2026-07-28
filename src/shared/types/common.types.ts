/**
 * SoccerMatch — Tipos Genéricos Compartidos
 */

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export type AsyncState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};
