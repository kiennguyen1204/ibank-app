import { ExpoConfig, ConfigContext } from '@expo/config';

const isExpoGo = process.env.EXPO_PUBLIC_EXPO_GO === 'true';

const APP_LINK_HOST = 'ibank.com';

const APP_SCHEME = 'com.ibank.app';

export default ({ config }: ConfigContext): ExpoConfig => {
  const basePlugins: any[] = [
    'expo-router',
    [
      'expo-splash-screen',
      {
        image: './assets/images/splash-icon.png',
        imageWidth: 126.78,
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
    [
      'expo-local-authentication',
      {
        faceIDPermission: 'Allow $(PRODUCT_NAME) to use Face ID.',
      },
    ],
  ];

  const firebasePlugins: any[] = isExpoGo
    ? []
    : ['@react-native-firebase/app', '@react-native-firebase/auth'];

  return {
    ...config,
    name: 'ibank',
    slug: 'ibank',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',

    scheme: APP_SCHEME,

    userInterfaceStyle: 'automatic',
    newArchEnabled: true,
    runtimeVersion: '1.0.1',
    updates: {
      url: 'https://u.expo.dev/2a4383e5-a617-46a0-b3e3-e25c1a5542c6',
    },

    ios: {
      supportsTablet: true,
      bundleIdentifier: 'com.ibank.app',
      associatedDomains: [`applinks:${APP_LINK_HOST}`],
      infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
        NSFaceIDUsageDescription:
          'This app uses Face ID for secure and convenient authentication.',
      },
      googleServicesFile: './GoogleService-Info.plist',
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/images/adaptive-icon.png',
        backgroundColor: '#281C9D',
      },
      edgeToEdgeEnabled: true,
      package: 'com.ibank.app',
      googleServicesFile: './google-services.json',
      // jsEngine: 'jsc',
      permissions: [
        'android.permission.CAMERA',
        'android.permission.RECORD_AUDIO',
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.USE_BIOMETRIC',
        'android.permission.USE_FINGERPRINT',
      ],
      intentFilters: [
        {
          action: 'VIEW',
          category: ['BROWSABLE', 'DEFAULT'],
          autoVerify: true,
          data: [
            { scheme: 'https', host: APP_LINK_HOST, pathPrefix: '/' },
            { scheme: 'https', host: `www.${APP_LINK_HOST}`, pathPrefix: '/' },
          ],
        },
      ],
    },

    web: {
      bundler: 'metro',
      output: 'static',
      favicon: './assets/images/favicon.png',
    },
    plugins: [...basePlugins, ...firebasePlugins],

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

      appLinkHost: APP_LINK_HOST,
      appScheme: APP_SCHEME,
    },
  };
};
