/**
 * SoccerMatch — Inicialización y Configuración Central de Firebase
 * -------------------------------------------------------------------------
 * Este módulo centraliza la inicialización de servicios de Firebase (Auth,
 * Firestore, Storage, Analytics) para ser consumido de forma agnóstica
 * por repositorios, servicios e infraestructura global.
 */

export function initializeFirebaseApp() {
  // Configuración preparada para el SDK de Firebase / React Native Firebase
  return {
    name: '[SoccerMatchApp]',
    options: {
      projectId: 'soccermatch-app',
    },
  };
}

export function getFirebaseFirestore() {
  return null; // Stub hasta inyectar credenciales de producción
}

export function getFirebaseAuth() {
  return null; // Stub hasta inyectar credenciales de producción
}

export function getFirebaseStorage() {
  return null; // Stub hasta inyectar credenciales de producción
}
