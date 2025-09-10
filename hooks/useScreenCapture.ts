import { useEffect } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';

interface UseScreenCaptureOptions {
  preventOnMount?: boolean;
  allowOnActive?: boolean;
  logErrors?: boolean;
}

export const useScreenCapture = (options: UseScreenCaptureOptions = {}) => {
  const {
    preventOnMount = true,
    allowOnActive = false,
    logErrors = true,
  } = options;

  useEffect(() => {
    let mounted = true;

    const handleAppStateChange = async (nextAppState: AppStateStatus) => {
      if (!mounted) return;

      if (nextAppState === 'background' || nextAppState === 'inactive') {
        // Always prevent screen capture when app goes to background
        await ScreenCapture.preventScreenCaptureAsync();
      } else if (nextAppState === 'active' && allowOnActive) {
        // Only allow screen capture when app becomes active if explicitly enabled
        await ScreenCapture.allowScreenCaptureAsync();
      }
    };
    if (preventOnMount) {
      ScreenCapture.preventScreenCaptureAsync();
    }

    // Listen for app state changes
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      mounted = false;
      subscription?.remove();
      if (preventOnMount && allowOnActive) {
        ScreenCapture.allowScreenCaptureAsync();
      }
    };
  }, [preventOnMount, allowOnActive, logErrors]);

  const preventScreenCapture = async () => {
    await ScreenCapture.preventScreenCaptureAsync();
  };

  const allowScreenCapture = async () => {
    await ScreenCapture.allowScreenCaptureAsync();
  };

  return {
    preventScreenCapture,
    allowScreenCapture,
  };
};
