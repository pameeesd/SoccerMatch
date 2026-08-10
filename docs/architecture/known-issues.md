# Problemas Conocidos e Incompatibilidades de Infraestructura

Este documento registra los problemas conocidos de empaquetado, compatibilidad de runtime y las soluciones técnicas implementadas en SoccerMatch.

---

## 1. Incompatibilidad de Zustand ESM con Expo Web (`import.meta`)

### Fecha de Detección
4 de agosto de 2026

### Síntoma
Al empaquetar la aplicación para **Expo Web** (`platform: 'web'`), el bundler de Metro compila correctamente pero la aplicación web muestra una pantalla totalmente en blanco en el navegador con el siguiente error sintáctico en consola:
```text
Uncaught SyntaxError: Cannot use 'import.meta' outside a module
```
En Expo Go / iOS / Android la aplicación funciona perfectamente sin ningún fallo.

### Causa Raíz
1. La librería `zustand` (v4.5.7) incluye en su manifiesto `package.json` reglas de exportación de módulos (`"exports"`) donde la condición `"import"` mapea a sus compilaciones ESM en `node_modules/zustand/esm/*.mjs`.
2. Dentro de estos archivos ESM (`index.mjs`, `vanilla.mjs`, `middleware.mjs`, `context.mjs`), Zustand utiliza evaluaciones de entorno basadas en ESM:
   ```javascript
   if ((import.meta.env ? import.meta.env.MODE : void 0) !== "production")
   ```
3. Cuando Metro empaqueta para la plataforma Web (`platform: 'web'`), resuelve la condición `"import"` de Zustand. Dado que Metro Web empaqueta el bundle JS para ser ejecutado en el navegador dentro de un contexto de script estándar (no en `<script type="module">`), la presencia literal de `import.meta` genera un error sintáctico en el motor V8/JavaScript del navegador.
4. En plataformas móviles (`ios` / `android`), Metro resuelve la condición `"react-native"`, apuntando a la versión CommonJS (`./index.js`), la cual utiliza sintaxis compatible y no contiene `import.meta`.

### Solución Aplicada
Se configuró un `resolveRequest` personalizado en `metro.config.js` que intercepta las importaciones de `zustand` únicamente cuando el bundle se compila para la plataforma **Web** (`platform === 'web'`), redirigiéndolas a sus correspondientes archivos CommonJS (`zustand/index.js`, `zustand/middleware.js`, etc.):

```javascript
// metro.config.js
config.resolver = {
  ...resolver,
  resolveRequest: (context, moduleName, platform) => {
    if (platform === 'web' && (moduleName === 'zustand' || moduleName.startsWith('zustand/'))) {
      const subpath = moduleName === 'zustand' ? 'index.js' : `${moduleName.replace(/^zustand\//, '')}.js`;
      try {
        const cjsPath = require.resolve(`zustand/${subpath}`);
        return {
          filePath: cjsPath,
          type: 'sourceFile',
        };
      } catch (e) {}
    }
    return context.resolveRequest(context, moduleName, platform);
  },
};
```

### Motivo de la Elección
* **Aislamiento por Plataforma:** La solución se aplica **exclusivamente a Web**, manteniendo intacto el flujo optimizado de iOS y Android.
* **Cero Modificación de `node_modules`:** No altera paquetes de terceros localmente, garantizando builds reproducibles en CI/CD y en instalaciones limpias (`npm install`).
* **Sin Dependencias Adicionales:** Evita incluir plugins pesados de Babel (como `@babel/plugin-transform-import-meta`) que ralentizarían el tiempo de transpilación de todo el proyecto.
* **Mantenibilidad:** Es una regla explícita en la infraestructura de bundling de Metro, limpia y alineada con la arquitectura de SoccerMatch.
