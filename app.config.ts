import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'GymAI',
  slug: 'gymai',
  owner: 'kiv2012',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'gymai',
  userInterfaceStyle: 'automatic',
  ios: {
    icon: './assets/expo.icon',
  },
  android: {
    package: 'vn.gymai.app',
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/images/android-icon-foreground.png',
      backgroundImage: './assets/images/android-icon-background.png',
      monochromeImage: './assets/images/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    // expo-status-bar từ 58.0.6 có config plugin; `expo install --fix` yêu cầu khai ở đây.
    'expo-status-bar',
    [
      'expo-splash-screen',
      {
        backgroundColor: '#208AEF',
        image: './assets/images/splash-icon.png',
        imageWidth: 76,
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    // Project trên EAS (@kiv2012/gymai). ID này không phải bí mật.
    eas: { projectId: '817461eb-9ef8-4d12-b2bb-2dccc87b078f' },
  },
};

export default config;
