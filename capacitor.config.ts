import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.sprako.ai',
  appName: 'Sprako',
  webDir: 'dist',
  server: {
    androidScheme: 'http',
    hostname: 'localhost',
  },
  android: {
    buildOptions: {
      keystorePath: undefined,
      keystoreAlias: undefined,
    },
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
    Camera: {
      permissions: ['camera'],
    },
  },
};

export default config;
