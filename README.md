# SoccerMatch Mobile App ⚽📱

> **Estándar PEP (Persevera Engineering Playbook) — Nivel 4 Compliant**

---

## 1. Descripción
**SoccerMatch** es una plataforma móvil multiplataforma (iOS y Android) diseñada para conectar a la comunidad del fútbol amateur e institucional. Permite la reserva de canchas, la organización de pichangas, el seguimiento de estadísticas individuales (estilo EA FC / FIFA), y la gestión completa de torneos, planteles y sedes deportivas.

---

## 2. Objetivos
- Digitalizar y simplificar la reserva de canchas y la organización de partidos de fútbol.
- Proporcionar una experiencia personalizada e independiente para 5 perfiles de usuario (`player`, `coach`, `venue`, `organization`, `guest`).
- Ofrecer observabilidad de rendimiento individual con tarjetas interactivas de jugador (`FutCard`).
- Mantener una fidelidad visual del 100% con el Design System de Figma en modo oscuro.

---

## 3. Tecnologías
- **Framework Móvil:** React Native 0.74 + Expo 51 + TypeScript 5.3
- **Navegación:** React Navigation v6 (Stack Navigator + Bottom Tabs Navigator)
- **Gestión de Estado & Caché:** Zustand + TanStack React Query + AuthContext
- **Cliente HTTP:** Axios con Interceptores JWT (`https://soccermaster-api.onrender.com`)
- **Estilos & UI:** StyleSheet modularizado con Tokens de Diseño Figma (`#07BB65` Verde Neón)
- **DevOps & CI:** Docker, Docker Compose y GitHub Actions

---

## 4. Arquitectura

```text
SoccerMatch/
├── .github/             # Workflows de CI/CD e Issue/PR Templates
├── docs/                # Documentación técnica (ARCHITECTURE.md, DEPLOYMENT.md)
├── tests/               # Pruebas automatizadas con Jest
├── scripts/             # Scripts de compilación y automatización
├── assets/              # Recursos gráficos y logotipos SVG
├── docker/              # Dockerfile y docker-compose.yml
├── src/
│   ├── api/             # Cliente Axios y mapeo de endpoints REST
│   ├── components/      # Biblioteca de componentes UI Dark Mode (#2B2F2E & #07BB65)
│   ├── config/          # Variables de entorno y constantes globales
│   ├── data/            # Contexto de autenticación y almacenamiento seguro
│   ├── hooks/           # Custom React hooks
│   ├── navigation/      # Router modular por roles
│   ├── screens/         # Pantallas organizadas por rol de negocio
│   ├── theme/           # Tokens de diseño Figma (Colors, Typography, Spacing, Radius)
│   └── types/           # Interfaces estrictas TypeScript
├── .gitignore
├── LICENSE
├── README.md
└── CHANGELOG.md
```

---

## 5. Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Pamel-Dev/SoccerMatch.git
   cd SoccerMatch
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar en entorno de desarrollo con Expo:**
   ```bash
   npx expo start
   ```

4. **Ejecutar chequeo de tipos estricto:**
   ```bash
   npm run lint
   ```

---

## 6. Capturas

| Flujo de Entrada | Tarjeta FutCard | Dashboard Jugador |
|---|---|---|
| *Modo Oscuro Figma* | *Stats EA FC* | *Partidos Cercanos* |

---

## 7. Roadmap
- [x] Arquitectura de navegación de 5 roles (`v0.1.0`)
- [x] Integración de componentes UI y tokens Figma (`v0.1.0`)
- [x] Configuración CI/CD con GitHub Actions y Docker (`v0.1.0`)
- [ ] Push Notifications para recordatorios de partidos (`v0.2.0`)
- [ ] Integración de pagos con MercadoPago / Webpay (`v0.3.0`)

---

## 8. Estado
![CI](https://github.com/Pamel-Dev/SoccerMatch/workflows/CI/badge.svg)  
**Versión Actual:** `v0.1.0` (Estado: Estável / Producción Ready)

---

## 9. Licencia
Este proyecto está bajo la Licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.
