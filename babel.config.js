module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    [
      'module-resolver',
      {
        alias: {
          '@constants': './src/constants',
          '@routes': './src/routes',
          '@screens': './src/screens',
          '@components': './src/components',
          '@hooks': './src/hooks',
          '@services': './src/services',
          '@utils': './src/utils',
          '@store': './src/store',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};
