# SoccerMatch — App (React Native + Expo)

Estructura inicial de carpetas, módulos y componentes del frontend de SoccerMatch.
App dark-mode de métricas de fútbol amateur para Chile. Stack: **React Native +
Expo (TypeScript)**, **Expo Router** (navegación file-based), **Figma como fuente de
verdad** del Design System.

> Este repo es el **andamiaje**: la arquitectura, los tokens, los componentes base
> (Tier 1), el árbol de navegación de los 5 roles y un feature de ejemplo
> (`matches`) ya funcionando contra datos mock. El resto de pantallas existen como
> placeholders que compilan y se reemplazan feature por feature.

> **Convención de nombres:** carpetas, rutas e identificadores de código en
> **inglés**. El texto visible de UI (títulos, labels) va en **español** porque la
> app es para usuarios chilenos.

---

## 1. Puesta en marcha (Luis)

Este paquete **no incluye `node_modules` ni el binario nativo**. Se monta sobre un
proyecto Expo limpio para que las versiones las fije el SDK:

```bash
# 1. Crear el proyecto base (o usar este como carpeta destino)
npx create-expo-app@latest soccermatch-app --template blank-typescript

# 2. Copiar encima el contenido de este zip (app/, src/, assets/, configs)

# 3. Instalar dependencias con las versiones que Expo recomienda
npx expo install expo-router expo-font expo-splash-screen expo-status-bar expo-constants \
  react-native-safe-area-context react-native-screens \
  @expo-google-fonts/inter @expo/vector-icons \
  @tanstack/react-query zustand @react-native-async-storage/async-storage

# (opcional, para el render del FutCard / efectos avanzados)
npx expo install @shopify/react-native-skia

# 4. Levantar
npx expo start
```

`package.json` lista las dependencias **como referencia** (sin versiones fijas a
propósito); `npx expo install` resuelve las compatibles con el SDK.

---

## 2. Convenciones

- **Alias de imports:** `@/` → `src/` (en `tsconfig.json` y `babel.config.js`).
  Siempre `import { Button } from '@/components/ui'`, nunca rutas relativas largas.
- **Idioma:** carpetas/segmentos de ruta e identificadores en **inglés**
  (`matches`, `profile`, `useMatches`, `MatchCard`); copy de UI en **español**.
- **Rutas finas:** `app/` solo enruta. La lógica vive en `src/features/<f>/screens`.
- **Texto:** siempre `<Text variant="…">`; nunca `<Text>` pelado de RN ni
  `fontWeight` suelto (el peso va horneado en la familia Inter; ver `theme.ts`).
- **Estilos:** todo sale de `theme` (`@/theme`). Cero colores/medidas hardcodeadas.

---

## 3. Estructura

```
app/                         Rutas (Expo Router). Solo navegación.
  _layout.tsx                Carga fuentes, gate de splash, providers, FondoHero.
  index.tsx                  Redirige según sesión/rol.
  (auth)/                    Shell INVITADO: splash, account-type, login, register/…
  (player)/                  Shell JUGADOR: home, matches, stats, profile
  (coach)/                   Shell ENTRENADOR: home, matches, squad, stats, profile
  (venue)/                   Shell SEDE (B2B): dashboard, schedule, fields, reports, settings
  (organization)/            Shell ORGANIZACIÓN (B2B): 4 tabs; módulos por-torneo anidados en Torneos

src/
  theme/                     theme.ts — tokens 1:1 de Figma (colores, spacing, tipografía…)
  components/
    ui/                      Tier 1 — primitivos (Button, Input, Text, Card, Badge…)
    composite/               Tier 2 — compuestos (MatchCard, PlayerRow, StatTile, FutCard*)
    layout/                  FondoHero, Screen, PlaceholderScreen
  features/                  Rebanadas verticales por dominio (ver features/README.md)
  hooks/                     useResponsive, useSession
  lib/                       api/ (cliente fetch), query/ (QueryClient)
  stores/                    Zustand (session.store)
  providers/                 AppProviders (SafeArea > Query > Session)
  navigation/                roleToRoute (rol → shell)
  types/                     db.ts — enums/tipos del dominio (espejo del schema)
  constants/  utils/

assets/                      fonts/, images/ (fondo-hero.png — reemplazar por @3x)
```
\* pendiente — ver §4.

### Shells por rol

Login resuelve el rol contra la DB y `roleToRoute` redirige al shell:

| Rol            | Shell            | Navegación |
|----------------|------------------|------------|
| Invitado       | `(auth)`         | Stack (sin tabs) |
| Jugador        | `(player)`       | Tabs: Home · Partidos · Stats · Perfil |
| Entrenador     | `(coach)`        | Tabs: Home · Partidos · Plantel · Stats · Perfil |
| Sede           | `(venue)`        | Tabs: Inicio · Agenda · Canchas · Reportes · Ajustes |
| Organización   | `(organization)` | Tabs: Inicio · Torneos · Stats · Perfil (sub-pestañas dentro de cada tab) |

> **Jugador y Entrenador son grupos separados** (a pedido de Pamela, para mantener
> cada flujo ordenado). No duplican lógica: ambos montan los mismos screens de
> `src/features/`. Un screen reutilizado recibe su ruta base por prop —
> p. ej. `<MatchListScreen basePath="/(coach)/matches" />`.

---

## 4. Design System en código

Espejo de la jerarquía de Figma y arquitectura "desde el Design System hacia las pantallas":

### Jerarquía del Design System

1. **Foundation (`src/theme/`, `DS_ICONS`)**: Tokens (colores, espaciado, tipografía, bordes, elevación, íconos y marcas).
2. **Primitive (`src/components/ui/`)**: Componentes básicos (Text, Icon, Button, Badge, Chip, Avatar, Input, Toggle).
3. **Composite (`src/components/composite/`)**: Combinación de primitivos (MatchCard, FutCard, AchievementCard, ClanCard, Toast).
4. **Navigation (`src/components/navigation/`)**: Sistema de navegación reutilizable (BottomNavigation, BottomNavigationItem, TopAppBar, AppBarAction, BackButton, SearchHeader).
5. **Layout (`src/components/layout/`)**: Estructura (SafeAreaLayout, Screen, PageContainer, ScreenHeader, ContentContainer, KeyboardContainer, FondoHero).
6. **Feature (`src/features/`)**: Componentes exclusivos de un módulo de dominio que no son reutilizables fuera de él.

> 🔴 **REGLA PERMANENTE DEL PROYECTO (OBLIGATORIA)**:
> Toda nueva UI reutilizable debe incorporarse **primero al Design System** antes de implementarse en una pantalla.
> Las pantallas son meras composiciones de componentes del Design System + hooks + navegación. Si un patrón visual aparece en 2 o más pantallas, se extrae inmediatamente al DS.

### Fondo

`FondoHero` aplica el fondo **radial-hero** como **PNG raster estático** edge-to-edge.
El archivo actual (`assets/images/fondo-hero.png`) es un placeholder de baja
resolución: **reemplazar por el export @3x (~1080–1290px de ancho)** desde Figma.

### Responsivo

`useResponsive` implementa las 3 size classes del spec de 7 capas
(Compact < 360 · Regular 360–430 · Expanded > 430), base de diseño 390dp. Safe areas
explícitas centralizadas en `Screen`; fondos edge-to-edge en `FondoHero`.

---

## 5. Datos (mock → backend)

Flujo cableado de punta a punta, hoy contra **mock**:

```
screen → hook (React Query) → api/*.api.ts (hoy mock) → [futuro] lib/api/client.ts → backend
```

Cuando exista el endpoint, se cambia el cuerpo de la función en `api/` por
`api.get(...)`/`api.post(...)`; **firmas y hooks no cambian**. `matches` es el
ejemplo completo (lista, detalle, crear).

> **Stack de datos:** el andamiaje viene con **TanStack Query + Zustand** únicamente
> para que compile y el flujo sea demostrable. **No es una decisión de diseño** — la
> define el equipo técnico (Luis) junto con el backend. El reemplazo está acotado: la
> capa `api/` es agnóstica de la herramienta de estado.

---

## 6. Decisiones — estado

Resueltas con Pamela:

1. **Entrenador = grupo propio `(coach)`** ✔ (separado de `(player)` para orden;
   comparten features).
4. **Nombres todo en inglés** ✔ (UI en español).
5. **FutCard:** queda como stub; Pamela exportará el **SVG desde Affinity** (listo,
   falta exportar) y se integra con datos superpuestos.

2. **Organización en 4 tabs** ✔ (Inicio · Torneos · Stats · Perfil). Los 8 módulos
   del inventario se agrupan dentro:
   - **Torneos** es el hub; cada torneo abre sub-pestañas (top-tabs):
     Tabla · Fixtures · Partidos · Equipos (todos por-torneo).
   - **Perfil** agrupa lo administrativo: Configuración + Sedes vinculadas.
   > Cambia respecto al `04_feature_inventory_v4` (que lista 8 tabs); conviene
   > actualizar ese doc para reflejar la nueva navegación.

Pendientes:

3. **Stack de datos** — lo define Luis (no es decisión de UX). El default actual es
   solo para que el andamiaje corra.

Recordatorio menor: reemplazar `fondo-hero.png` por el export @3x.

---

## 7. Próximos pasos sugeridos

- Sign-off de **CR-FE-01** (RN) por Luis y Gabriel, y **CR-BE-01** (Postgres) por Luis.
- Subir Tier 2 del DS y reemplazar los `MatchCard`/`PlayerRow`/`StatTile` v0.
- Continuar `matches` (estados de partido, eventos en tiempo real, scoring).
- Implementar features en orden de prioridad usando `_TEMPLATE/`.
