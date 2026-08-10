const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const fs = require('fs');

module.exports = (() => {
  const config = getDefaultConfig(__dirname);

  const { transformer, resolver } = config;

  config.transformer = {
    ...transformer,
    babelTransformerPath: require.resolve('react-native-svg-transformer'),
  };
  config.resolver = {
    ...resolver,
    assetExts: resolver.assetExts.filter((ext) => ext !== 'svg'),
    sourceExts: [...resolver.sourceExts, 'svg'],
    resolveRequest: (context, moduleName, platform) => {
      const currentPlatform = platform || context.platform;
      // Forzar resolución CJS de Zustand únicamente para la plataforma Web
      // previene Uncaught SyntaxError: Cannot use 'import.meta' outside a module
      if (currentPlatform === 'web') {
        if (moduleName === 'zustand') {
          return {
            filePath: path.resolve(__dirname, 'node_modules/zustand/index.js'),
            type: 'sourceFile',
          };
        }
        if (moduleName.startsWith('zustand/')) {
          const cleanSubpath = moduleName
            .replace(/^zustand\//, '')
            .replace(/^esm\//, '')
            .replace(/\.mjs$/, '');
          const candidatePath = path.resolve(__dirname, `node_modules/zustand/${cleanSubpath}.js`);
          if (fs.existsSync(candidatePath)) {
            return {
              filePath: candidatePath,
              type: 'sourceFile',
            };
          }
        }
      }
      return context.resolveRequest(context, moduleName, platform);
    },
  };

  return config;
})();
