import { DevSettings, NativeModules } from 'react-native';
import { Stack } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { loadAsync } from 'expo-font';
import { preventAutoHideAsync, hideAsync } from 'expo-splash-screen';
import Toast from 'react-native-toast-message';
import { StatusBar } from 'expo-status-bar';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Constants
import { STALE_TIME } from '@/constants';

// Components
import NetworkStatusBanner from '@/components/NetworkStatusBanner';
import AppOverlay from '@/components/AppOverlay';

// Services
import { SSLPinningService } from '@/services';

// Hooks
import { useAppLinking } from '@/hooks';

// Utils
import { isIOS } from '@/utils';

preventAutoHideAsync();

const storybookEnabled = process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === 'true';
const StorybookUIRoot = require('../.storybook').default;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: STALE_TIME,
    },
  },
});

const { AntiDebugging } = NativeModules;

export default function RootLayout() {
  const [appIsReady, setAppIsReady] = useState(false);
  const [showStorybook, setShowStorybook] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  // Initialize app linking
  useAppLinking();

  useEffect(() => {
    if (__DEV__) {
      // Toggle Storybook
      DevSettings.addMenuItem('Toggle Storybook', () => {
        setShowStorybook(prev => !prev);
      });
    }
  }, []);

  useEffect(() => {
    !isIOS() && AntiDebugging.checkDebugger();
  }, []);

  useEffect(() => {
    async function prepare() {
      // Initialize SSL Pinning for secure API calls
      SSLPinningService.initializeSSLPinning();

      await loadAsync({
        'Poppins-Light': require('../assets/fonts/Poppins-Light.ttf'),
        'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
        'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
        'Poppins-SemiBold': require('../assets/fonts/Poppins-SemiBold.ttf'),
        'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
      });
      setAuthReady(true);
      setAppIsReady(true);
    }
    prepare();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady && authReady) {
      await hideAsync();
    }
  }, [appIsReady, authReady]);

  useEffect(() => {
    if (appIsReady && authReady) {
      onLayoutRootView();
    }
  }, [appIsReady, authReady, onLayoutRootView]);

  if (!appIsReady) {
    return null;
  }

  if (showStorybook && storybookEnabled && __DEV__) {
    return <StorybookUIRoot />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <StatusBar style="auto" />
      <NetworkStatusBanner />
      <Toast />
      <AppOverlay />
    </QueryClientProvider>
  );
}
