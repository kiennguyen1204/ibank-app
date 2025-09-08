import { ExpoConfig, ConfigContext } from '@expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'ibank',
  slug: 'ibank',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/images/icon.png',
  scheme: 'com.ibank.app',
  userInterfaceStyle: 'automatic',
  newArchEnabled: true,
  runtimeVersion: '1.0.0',
  updates: {
    url: 'https://u.expo.dev/2a4383e5-a617-46a0-b3e3-e25c1a5542c6',
  },

  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.ibank.app',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
    runtimeVersion: {
      policy: 'appVersion',
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/images/adaptive-icon.png',
      backgroundColor: '#281C9D',
    },
    edgeToEdgeEnabled: true,
    package: 'com.ibank.app',
    googleServicesFile: './google-services.json',
    runtimeVersion: '1.0.0',
    permissions: [
      'android.permission.CAMERA',
      'android.permission.RECORD_AUDIO',
      'android.permission.READ_EXTERNAL_STORAGE',
      'android.permission.WRITE_EXTERNAL_STORAGE',
    ],
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './assets/images/favicon.png',
  },
  plugins: [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        imageWidth: 200,
        resizeMode: 'contain',
        backgroundColor: '#281C9D',
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission:
          'The app accesses your photos to let you share them with your friends.',
      },
    ],
    'expo-secure-store',
    'expo-media-library',
    './plugins/react-native-ssl-pinning',
    [
      'expo-asset',
      {
        assets: [
          './assets/images/wallet.png',
          './assets/images/transfer.png',
          './assets/images/bill.png',
          './assets/images/credit.png',
          './assets/images/transaction.png',
          './assets/images/save.png',
          './assets/images/withdraw.png',
          './assets/images/mobile.png',
          './assets/images/beneficiary.png',
          './assets/images/logo.png',
          './assets/images/illustration.png',
          './assets/images/illustration_mobile.png',
        ],
      },
    ],
    '@react-native-firebase/app',
    '@react-native-firebase/auth',
  ],

  experiments: {
    typedRoutes: true,
    reactCompiler: true,
  },
  extra: {
    eas: {
      projectId: '2a4383e5-a617-46a0-b3e3-e25c1a5542c6',
    },
    // buildDate is injected at config evaluation time so the app can show "Date of manufacture"
    buildDate: new Date().toISOString(),
    apiUrl: process.env.EXPO_PUBLIC_API_URL,
  },
});
