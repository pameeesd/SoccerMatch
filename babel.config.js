// SoccerMatch · Babel
// El preset 'babel-preset-expo' ya incluye el plugin de expo-router (SDK 50+).
// 'module-resolver' habilita el alias @/ -> ./src para runtime (TS lo resuelve por tsconfig).
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./'],
          alias: {
            '@': './src',
          },
          extensions: ['.ts', '.tsx', '.js', '.jsx', '.json'],
        },
      ],
      'react-native-worklets/plugin',
      'react-native-reanimated/plugin',
    ],
  };
};
