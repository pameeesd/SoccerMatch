# SoccerMatch — Directrices Permanentes de Desarrollo (Architecture & QA Policy)

Este documento establece las reglas obligatorias para toda implementación del proyecto SoccerMatch en este workspace.
Estas reglas tienen prioridad sobre cualquier tarea puntual y deberán respetarse en todos los sprints.

## 1. Filosofía del Proyecto
SoccerMatch no se desarrolla pantalla por pantalla. Se desarrolla mediante una arquitectura basada en:
`Figma → Análisis → Design System → Feature → Screen → QA → Commit`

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

Si existe alguna diferencia con Figma, debe justificarse explícitamente. El objetivo es una correspondencia visual del 100%.

## 3. Ningún Componente se Duplica
Antes de crear cualquier componente responder obligatoriamente:
*¿Este componente puede reutilizarse en otra pantalla?*
Si la respuesta es **Sí**: Debe incorporarse primero al Design System. Luego podrá utilizarse en cualquier pantalla.

## 4. Pantallas = Composición
Las pantallas no implementan UI. Las pantallas únicamente componen componentes existentes.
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

## 5. Separación de Responsabilidades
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

## 6. Manejo de Datos
Mientras Firebase no esté integrado:
- Todo debe provenir de `mock/`.
- Está prohibido: `fetch`, `Firestore`, `Supabase`, `PostgreSQL`, APIs reales.

## 7. Design System
Todo nuevo componente reutilizable debe:
- Incorporarse al DS.
- Añadirse al catálogo `/ds`.
- Mostrar todas sus variantes.
- Incluir estados visuales.

## 8. Theme
Está prohibido escribir valores hardcodeados como:
`color: "#00D46A"`, `padding: 16`, `margin: 12`, `fontSize: 14`
Todos los valores deben provenir del Theme del proyecto.

## 9. Navegación
- Toda navegación debe realizarse mediante Expo Router.
- No deben existir rutas huérfanas.
- Toda pantalla debe poder volver correctamente.

## 10. Accesibilidad
Todo componente nuevo debe incluir cuando corresponda:
- `accessibilityRole`
- `accessibilityLabel`
- `accessibilityHint`

## 11. Modo Invitado
Nunca crear pantallas duplicadas. Siempre reutilizar con props/capacidades, p. ej.:
`<HomeScreen mode="guest"/>`
`<HomeScreen mode="player"/>`
El comportamiento dependerá del sistema de capacidades, no del rol hardcodeado.

## 12. Calidad Visual
Antes de finalizar una tarea comparar siempre:
`Figma → Expo Web → Expo Go`
La implementación debe coincidir visualmente.

## 13. Flujo de Desarrollo Obligatorio
Cada Sprint / Tarea deberá seguir el siguiente proceso:
1. **Analizar Figma:** Detectar componentes reutilizables.
2. **Actualizar el Design System:** Crear/modificar componentes reutilizables.
3. **Actualizar el catálogo `/ds`:** Añadir variantes e interactividad en la pantalla `/ds`.
4. **Crear o actualizar la Feature:** Organizar en `components/`, `hooks/`, `mock/`, `services/`, `types/`, `index.ts`.
5. **Implementar la Screen:** Componer la pantalla usando solo componentes existentes.
6. **Ejecutar Typecheck:** `npx tsc --noEmit` y resolver cualquier error.
7. **Validar en Expo Web:** Corregir diferencias visuales.
8. **Validar en Expo Go:** Corregir `SafeArea`, Gestos, Navegación y Rendimiento.
9. **QA del flujo completo:** Probar todo el flujo afectado, no solo la pantalla actual.
10. **Generar informe de implementación:** Indicar componentes creados, reutilizados, cambios en DS, archivos modificados, estado de TypeScript, validación visual, Expo Go y problemas conocidos.

## 14. Política de QA
No corregir errores inmediatamente sin antes registrar cada hallazgo. Clasificarlos como:
`Arquitectura | UI | UX | Navegación | Design System | Performance | Responsive | Accesibilidad`
Al finalizar un Sprint, ejecutar una revisión completa antes de continuar.

## 15. Chequeo de Arquitectura
Antes de introducir una nueva Feature comprobar:
- ¿Existe un componente reutilizable?
- ¿Debe incorporarse al Design System?
- ¿Existe una Feature similar?
- ¿Debe utilizarse un Composite?
- ¿Puede reutilizarse en Coach / Organization / Venue?

## 17. Auditoría de Compatibilidad de Dependencias
Antes de incorporar cualquier nueva dependencia al proyecto, se debe realizar obligatoriamente una auditoría de compatibilidad previa comprobando la siguiente lista mínima:
- ¿Es compatible con Expo SDK actual / SDK 54?
- ¿Es compatible con Expo Router?
- ¿Es compatible con React Native Web?
- ¿Publica builds ESM y CJS compatibles?
- ¿Funciona correctamente en iOS, Android y Web?
- ¿Tiene problemas conocidos con Metro (p. ej. uso un-transformed de `import.meta`)?

---

### Instrucción Permanente para el Agente AI:
A partir de este momento, toda implementación deberá seguir obligatoriamente estas directrices. Si una solicitud entra en conflicto con ellas, el editor advierte y propone una alternativa compatible con la arquitectura del proyecto antes de escribir código.
