import NetInfo from '@react-native-community/netinfo';
import { onlineManager } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

// Styles
import { styles } from './styles';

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
