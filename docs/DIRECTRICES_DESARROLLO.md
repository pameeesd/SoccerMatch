# SoccerMatch — Directrices Permanentes de Desarrollo (Architecture & QA Policy)

Este documento establece las reglas obligatorias para toda implementación futura del proyecto SoccerMatch.

Estas reglas tienen prioridad sobre cualquier tarea puntual y deberán respetarse en todos los sprints.

## 1. Filosofía del Proyecto

SoccerMatch no se desarrolla pantalla por pantalla.

Se desarrolla mediante una arquitectura basada en:

```
Figma
  ↓
Análisis
  ↓
Design System
  ↓
Feature
  ↓
Screen
  ↓
QA
  ↓
Commit
```

Nunca implementar directamente una pantalla sin haber identificado previamente los componentes reutilizables.

## 2. Figma es la Fuente de Verdad

Todo desarrollo debe partir desde el diseño de Figma.

No se permite:
- Modificar tamaños
- Cambiar colores
- Alterar espaciados
- Cambiar iconografía
- Modificar radios
- Cambiar tipografía

Si existe alguna diferencia con Figma, debe justificarse explícitamente.
El objetivo es una correspondencia visual del 100%.

## 3. Ningún componente se duplica

Antes de crear cualquier componente responder obligatoriamente:
*¿Este componente puede reutilizarse en otra pantalla?*

Si la respuesta es **Sí**:
- Debe incorporarse primero al Design System.
- Luego podrá utilizarse en cualquier pantalla.

## 4. Pantallas = Composición

Las pantallas no implementan UI.
Las pantallas únicamente componen componentes existentes.

Ejemplo:
```tsx
<HomeScreen>
    <TopAppBar/>
    <SearchHeader/>
    <DateSelector/>
    <MatchSection/>
    <BottomNavigation/>
</HomeScreen>
```

No implementar lógica visual compleja dentro de una Screen.

## 5. Separación de responsabilidades

Cada Feature debe mantener la siguiente estructura:

```
feature/
  components/
  hooks/
  mock/
  services/
  types/
  index.ts
```

No mezclar responsabilidades.

## 6. Datos

Mientras Firebase no esté integrado:
Todo debe provenir de `mock/`.

Está prohibido:
- `fetch`
- `Firestore`
- `Supabase`
- `PostgreSQL`
- APIs reales

## 7. Design System

Todo nuevo componente reutilizable debe:
- Incorporarse al DS
- Añadirse al catálogo `/ds`
- Mostrar todas sus variantes
- Incluir estados visuales

## 8. Theme

Está prohibido escribir:
- `color: "#00D46A"`
- `padding: 16`
- `margin: 12`
- `fontSize: 14`

Todos los valores deben provenir del Theme.

## 9. Navegación

Toda navegación debe realizarse mediante Expo Router.
No deben existir rutas huérfanas.
Toda pantalla debe poder volver correctamente.

## 10. Accesibilidad

Todo componente nuevo debe incluir cuando corresponda:
- `accessibilityRole`
- `accessibilityLabel`
- `accessibilityHint`

## 11. Modo Invitado

Nunca crear pantallas duplicadas.
Siempre reutilizar:
- `<HomeScreen mode="guest"/>`
- `<HomeScreen mode="player"/>`

El comportamiento dependerá del sistema de capacidades. No del rol.

## 12. Calidad Visual

Antes de finalizar una tarea comparar siempre:
`Figma → Expo Web → Expo Go`
La implementación debe coincidir visualmente.

## 13. Flujo de Desarrollo Obligatorio

Cada Sprint deberá seguir el siguiente proceso.

1. **Paso 1:** Analizar Figma. Detectar componentes reutilizables.
2. **Paso 2:** Actualizar el Design System.
3. **Paso 3:** Actualizar el catálogo `/ds`.
4. **Paso 4:** Crear o actualizar la Feature.
5. **Paso 5:** Implementar la Screen.
6. **Paso 6:** Ejecutar `npx tsc --noEmit`. Resolver cualquier error.
7. **Paso 7:** Validar en Expo Web. Corregir diferencias visuales.
8. **Paso 8:** Validar en Expo Go. Corregir: SafeArea, Gestos, Navegación, Rendimiento.
9. **Paso 9:** Realizar QA del flujo completo. No únicamente de la pantalla desarrollada.
10. **Paso 10:** Generar un breve informe de implementación indicando:
   - Componentes nuevos creados.
   - Componentes reutilizados.
   - Cambios en el Design System.
   - Archivos creados/modificados.
   - Estado de TypeScript.
   - Resultado de la validación visual.
   - Resultado de la validación en Expo Go.
   - Problemas conocidos (si existen).

## 14. Política de QA

No corregir errores inmediatamente.
Registrar cada hallazgo.
Clasificarlos como:
`Arquitectura | UI | UX | Navegación | Design System | Performance | Responsive | Accesibilidad`

Al finalizar un Sprint ejecutar una revisión completa antes de continuar.

## 15. Arquitectura

Antes de introducir una nueva Feature comprobar:
- ¿Existe un componente reutilizable?
- ¿Debe incorporarse al Design System?
- ¿Existe una Feature similar?
- ¿Debe utilizarse un Composite?
- ¿Puede reutilizarse en Coach?
- ¿Puede reutilizarse en Organization?
- ¿Puede reutilizarse en Venue?

## 16. Objetivo Final

El objetivo no es únicamente construir una aplicación funcional.
El objetivo es construir una plataforma escalable que permita incorporar posteriormente:
- Firebase
- Tiempo real
- Chat
- Notificaciones
- Torneos
- Equipos
- Organizaciones
- Entrenadores
- Estadísticas
- Ranking
- Marketplace

sin necesidad de rehacer la arquitectura.

## 17. Auditoría de Compatibilidad de Dependencias

Antes de incorporar cualquier nueva dependencia al proyecto, se debe realizar obligatoriamente una auditoría de compatibilidad previa comprobando la siguiente lista mínima:
- ¿Es compatible con Expo SDK actual / SDK 54?
- ¿Es compatible con Expo Router?
- ¿Es compatible con React Native Web?
- ¿Publica builds ESM y CJS compatibles?
- ¿Funciona correctamente en iOS, Android y Web?
- ¿Tiene problemas conocidos con Metro (p. ej. uso un-transformed de `import.meta`)?

---

**Instrucción permanente:**
A partir de este momento, toda implementación deberá seguir obligatoriamente estas directrices. Si una solicitud entra en conflicto con ellas, el editor debe advertirlo y proponer una alternativa compatible con la arquitectura del proyecto antes de escribir código.

