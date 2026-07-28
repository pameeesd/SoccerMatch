# `src/features/` — Mapa de features

Cada **feature** es una rebanada vertical del producto: contiene su propio acceso a
datos, hooks, componentes y pantallas. Las rutas en `app/` son finas y solo montan
las pantallas que viven acá.

> Convención: nombres de carpetas y de código en **inglés**; el texto de UI
> (títulos, labels) va en **español** porque la app es para usuarios chilenos.

## Cómo está organizado un feature

Estructura canónica (ver `_TEMPLATE/` como referencia y `matches/` como ejemplo
ya desarrollado):

```
<feature>/
  api/         Acceso a datos (red). Sin React. Hoy devuelve mock; se cambia el
               cuerpo por api.get/post sin tocar los hooks.
  hooks/       React Query sobre api/. Es lo que consumen las pantallas.
  components/  UI propia del feature (lo reutilizable sube a components/composite).
  screens/     Pantallas montadas por rutas de app/.
  types.ts     Modelos que consume la UI (proyecciones, no tablas crudas).
  index.ts     Único punto de entrada público. app/ importa SOLO desde aquí.
```

**Regla de oro:** nada fuera del feature importa de sus archivos internos; todo
entra por `index.ts`.

## Estado actual

| Feature          | Dominio(s)                | Shell(s)                       | Estado |
|------------------|---------------------------|--------------------------------|--------|
| `matches`        | Match                     | player, coach                  | **Ejemplo desarrollado** (screens + hooks + api mock) |
| `_TEMPLATE`      | —                         | —                              | Plantilla de referencia |
| `auth`           | (transversal)             | (auth)                         | Andamiaje (rutas placeholder) |
| `home`           | Content, Match            | player, coach                  | Andamiaje |
| `profile`        | Player                    | player, coach                  | Andamiaje |
| `stats`          | Player, Competition       | player, coach, organization    | Andamiaje |
| `coaching`       | Coaching                  | coach (Squad)                  | Andamiaje |
| `social`         | Social                    | player                         | Andamiaje |
| `chat`           | Social                    | player                         | Andamiaje |
| `teams`          | Team                      | player, organization           | Andamiaje |
| `search`         | Search                    | player                         | Andamiaje |
| `news`           | Content                   | player                         | Andamiaje |
| `notifications`  | (transversal)             | todos                          | Andamiaje |
| `reservations`   | Reservation               | venue                          | Andamiaje |
| `venue`          | Venue                     | venue                          | Andamiaje |
| `organization`   | Organization, Competition | organization                   | Andamiaje |

Los 11 dominios del inventario (`04_feature_inventory_v4`) — Match, Reservation,
Venue, Social, Team, Coaching, Organization, Competition, Player, Content, Search —
quedan cubiertos por la tabla de arriba.

## Crear un feature nuevo

1. Copia `_TEMPLATE/` con el nombre del feature (en inglés, igual que el segmento
   de ruta: `reservations`, `profile`, …).
2. Define `types.ts`, llena `api/` (mock primero), expón hooks, arma screens.
3. Re-exporta lo público en `index.ts`.
4. Conecta la(s) screen(s) desde la ruta correspondiente en `app/`.

### Reutilizar un screen en varios shells

`matches` se monta en `(player)` y `(coach)`. Para que el mismo screen navegue
correctamente en cualquier shell, recibe su ruta base por prop en vez de hardcodear
rutas:

```tsx
// app/(player)/matches/index.tsx
<MatchListScreen basePath="/(player)/matches" />
// app/(coach)/matches/index.tsx
<MatchListScreen basePath="/(coach)/matches" />
```

> Las carpetas vacías conservan un `.gitkeep` solo para versionar la estructura;
> se puede borrar al agregar el primer archivo real.
