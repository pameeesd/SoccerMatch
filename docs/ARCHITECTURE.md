# Arquitectura del Sistema - SoccerMatch

## Visión General
SoccerMatch es una plataforma móvil multi-perfil desarrollada con **React Native + Expo** y **TypeScript**, utilizando un enfoque de **Feature-First Layered Architecture**.

## Perfiles del Sistema
1. **Jugador (`player`)**: Búsqueda de partidos, tarjeta `FutCard` (stats), reserva e inscripciones.
2. **Entrenador (`coach`)**: Convocatorias, alineación táctica y plantel.
3. **Sede (`venue`)**: Administración de canchas, tarifas y agenda de reservas.
4. **Organización (`org`)**: Ligas, torneos, fixtures y tabla de posiciones.
5. **Invitado (`guest`)**: Exploración libre con compuerta de conversión `GuestGate`.

## Pila Tecnológica
- **Mobile Core:** React Native 0.74 + Expo 51 + TypeScript.
- **Navegación:** React Navigation v6 (Stack + Bottom Tabs).
- **Estado & Caché:** Zustand + TanStack React Query + AuthContext.
- **API HTTP:** Axios con Interceptores JWT (`https://soccermaster-api.onrender.com`).
