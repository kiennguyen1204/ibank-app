import { StyleSheet } from 'react-native';

// Themes
import { colors, fontFamilies, fontSizes } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    gap: 13,
    flexDirection: 'row',
    alignItems: 'flex-end',
  },

  input: {
    flex: 1,
  },

  label: {
    fontSize: fontSizes.xs,
    marginBottom: 8,
    fontWeight: 600,
    color: colors.text.label,
  },

  button: {
    paddingHorizontal: 18,
    height: 46,
  },

  description: {
    fontSize: 14,
    color: colors.text.description,
    marginTop: 24,
    fontFamily: fontFamilies.medium,
  },

  phoneNumber: {
    color: colors.primary,
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
  },
});
