import { StyleSheet } from 'react-native';

// Themes
import { fontFamilies, colors } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'center',
    paddingTop: 25,
  },

  title: {
    fontSize: 24,
    fontWeight: '600',
    fontFamily: fontFamilies.semiBold,
    color: colors.dark,
    flex: 1,
    marginLeft: 16,
  },
});
