import { useEffect, useState } from 'react';
import { AppState } from 'react-native';

// Utils
import { isIOS } from '@/utils';

type Options = {
  onActive?: () => void;
  onInactive?: () => void;
};

export const useAppState = (options?: Options) => {
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (nextAppState === 'active') {
        setIsActive(true);

        // App is coming to the foreground
        options?.onActive?.();
      } else if (nextAppState.match(/inactive|background/)) {
        setIsActive(false);

        // App is going to the background
        options?.onInactive?.();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [options]);

  useEffect(() => {
    const appStateBlur =
      !isIOS() &&
      AppState.addEventListener('blur', () => {
        setIsActive(false);
      });

    const appStateFocus =
      !isIOS() &&
      AppState.addEventListener('focus', () => {
        setIsActive(true);
      });

    return () => {
      if (!isIOS()) {
        appStateBlur && appStateBlur.remove();
        appStateFocus && appStateFocus.remove();
      }
    };
  }, []);

  return { isActive };
};
