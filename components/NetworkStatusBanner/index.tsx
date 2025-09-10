import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

// Themes
import { colors } from '@/themes';

// Components
import TextCustom from '@/components/Text';

const NetworkStatusBanner = () => {
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    onlineManager.setEventListener(setOnline =>
      NetInfo.addEventListener(state => {
        setOnline(!!state.isConnected);
        setIsOffline(!state.isConnected);
      }),
    );
  }, []);

  if (!isOffline) return null;

  return (
    <View style={styles.container}>
      <TextCustom style={styles.text} size="base">
        No Internet Connection
      </TextCustom>
    </View>
  );
};

export default NetworkStatusBanner;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    width: '100%',
    height: 60,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999999,
  },

  text: {
    color: colors.light,
  },
});
