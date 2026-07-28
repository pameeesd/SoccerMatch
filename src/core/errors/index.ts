/**
 * SoccerMatch Core — Clases y Manejo Global de Errores
 */

export class AppError extends Error {
  constructor(
    message: string,
    public code: string = 'UNKNOWN_ERROR',
    public statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class NetworkError extends AppError {
  constructor(message = 'Error de conexión de red') {
    super(message, 'NETWORK_ERROR', 0);
    this.name = 'NetworkError';
  }
}

export class AuthError extends AppError {
  constructor(message = 'No autorizado') {
    super(message, 'AUTH_ERROR', 401);
    this.name = 'AuthError';
  }
}
