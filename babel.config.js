module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    '@babel/plugin-transform-export-namespace-from',
    [
      'module-resolver',
      {
        root: ['./src'],
        alias: {
          '@app': './src/app',
          '@entities': './src/entities',
          '@features': './src/features',
          '@pages': './src/pages',
          '@shared': './src/shared',
          '@widgets': './src/widgets',
          '@': './src',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
};
