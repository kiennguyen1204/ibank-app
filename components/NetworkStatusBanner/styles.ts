import { StyleSheet } from 'react-native';

// Constants
import { colors } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    width: '100%',
    height: 60,
    backgroundColor: colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999999,
  },

  text: {
    color: colors.light,
  },
});
