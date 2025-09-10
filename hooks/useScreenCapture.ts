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

      try {
        if (nextAppState === 'background' || nextAppState === 'inactive') {
          // Always prevent screen capture when app goes to background
          await ScreenCapture.preventScreenCaptureAsync();
        } else if (nextAppState === 'active' && allowOnActive) {
          // Only allow screen capture when app becomes active if explicitly enabled
          await ScreenCapture.allowScreenCaptureAsync();
        }
      } catch (error) {
        if (logErrors) {
          console.warn(
            'Failed to handle app state change screen capture:',
            error,
          );
        }
      }
    };

    const initializeScreenCapture = async () => {
      if (preventOnMount) {
        try {
          await ScreenCapture.preventScreenCaptureAsync();
        } catch (error) {
          if (logErrors) {
            console.warn('Failed to prevent initial screen capture:', error);
          }
        }
      }
    };

    initializeScreenCapture();

    // Listen for app state changes
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange,
    );

    return () => {
      mounted = false;
      subscription?.remove();
      if (preventOnMount && allowOnActive) {
        ScreenCapture.allowScreenCaptureAsync().catch(error => {
          if (logErrors) {
            console.warn('Failed to allow screen capture on cleanup:', error);
          }
        });
      }
    };
  }, [preventOnMount, allowOnActive, logErrors]);

  const preventScreenCapture = async () => {
    try {
      await ScreenCapture.preventScreenCaptureAsync();
    } catch (error) {
      if (logErrors) {
        console.warn('Failed to prevent screen capture:', error);
      }
    }
  };

  const allowScreenCapture = async () => {
    try {
      await ScreenCapture.allowScreenCaptureAsync();
    } catch (error) {
      if (logErrors) {
        console.warn('Failed to allow screen capture:', error);
      }
    }
  };

  return {
    preventScreenCapture,
    allowScreenCapture,
  };
};
