module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.ts', '.android.ts', '.ts', '.tsx', '.js', '.jsx', '.json'],
        alias: {
          '@api': './src/api',
          '@dto': './src/dto',
          '@navigation': './src/navigation',
          '@screens': './src/screens',
          '@model': './src/model',
          '@services': './src/services',
          '@components': './src/components',
          '@utils': './src/utils',
        },
      },
    ],
  ],
}
