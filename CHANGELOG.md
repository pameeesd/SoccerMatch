# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto se adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v0.1.0] - 2026-07-28

### Añadido
- Inicialización del proyecto móvil **SoccerMatch** siguiendo el estándar **PEP** (Persevera Engineering Playbook).
- Arquitectura de navegación multiperfil (5 roles: `player`, `coach`, `venue`, `organization`, `guest`).
- Tokens de diseño integrados con el Design System de Figma en modo oscuro (`#2B2F2E` & `#07BB65`).
- Componentes UI atómicos: `FutCard`, `MatchCard`, `GuestGate`, `Button`, `TextInput`, `StatusBadge`.
- Integración del cliente API Axios con soporte para JWT.
- CI/CD en GitHub Actions y contenedores Docker para desarrollo.
