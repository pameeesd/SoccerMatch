/**
 * Feature: _TEMPLATE  (copia esta carpeta para crear un feature nuevo)
 * -------------------------------------------------------------------------
 * Estructura canónica de un feature:
 *
 *   <feature>/
 *     api/         acceso a datos (red). Sin React.
 *     hooks/       React Query sobre api/. Lo que consumen las pantallas.
 *     components/  UI propia del feature.
 *     screens/     pantallas montadas por rutas de app/.
 *     types.ts     modelos que consume la UI.
 *     index.ts     ÚNICO punto de entrada público (esto).
 *
 * Regla: app/ y otros features importan SOLO desde este index, nunca de
 * archivos internos. Ver src/features/partidos como ejemplo ya desarrollado.
 */
export * from './types';
export * from './hooks';
export * from './api';
// export * from './components'; // Descomentar al añadir componentes propios a la plantilla
// export * from './screens';    // Descomentar al añadir pantallas propias a la plantilla

