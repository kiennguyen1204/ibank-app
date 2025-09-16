import { useEffect, useRef, useState } from 'react';
import { Animated, View, StyleSheet, Image } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';

// Hooks
import { useAppState } from '@/hooks';

// Themes
import { colors } from '@/themes';

// Constants
import { IMAGES } from '@/constants';

const AppOverlay = () => {
  const { isActive } = useAppState();
  const opacity = useRef(new Animated.Value(isActive ? 0 : 1)).current;
  const [shouldRender, setShouldRender] = useState(!isActive);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      if (isActive) {
        try {
          await ScreenCapture.preventScreenCaptureAsync();
        } catch {}
        Animated.timing(opacity, {
          toValue: 0,
          duration: 120,
          useNativeDriver: true,
        }).start(() => {
          if (!cancelled) setShouldRender(false);
        });
      } else {
        setShouldRender(true);
        opacity.setValue(0);
        Animated.timing(opacity, {
          toValue: 1,
          duration: 80,
          useNativeDriver: true,
        }).start(async () => {
          requestAnimationFrame(async () => {
            try {
              await ScreenCapture.allowScreenCaptureAsync();
            } catch {}
          });
        });
      }
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [isActive, opacity]);

  if (!shouldRender) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.cover, { opacity }]}>
      <View>
        <Image
          source={IMAGES.LOGO}
          style={styles.logo}
          resizeMode="contain"
          accessible
          accessibilityLabel="App logo"
          testID="app-overlay-logo"
        />
      </View>
    </Animated.View>
  );
};

export default AppOverlay;

export const styles = StyleSheet.create({
  cover: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.light,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 9999,
    elevation: 9999,
  },

  logo: {
    width: 130,
    height: 130,
  },
});
