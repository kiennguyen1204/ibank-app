import { StyleSheet } from 'react-native';

// Themes
import { colors } from '@/themes';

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
