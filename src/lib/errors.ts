/** Error normalizado de API para todo el app. */
export class ApiError extends Error {
  constructor(public status: number, message: string, public detail?: unknown) {
    super(message);
    this.name = 'ApiError';
  }
}

export function toUserMessage(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 0) return 'Sin conexión. Revisa tu internet e intenta de nuevo.';
    if (e.status === 401) return 'Tu sesión expiró. Inicia sesión nuevamente.';
    if (e.status >= 500) return 'Tuvimos un problema. Intenta más tarde.';
    return e.message || 'Algo salió mal.';
  }
  return 'Algo salió mal.';
}
