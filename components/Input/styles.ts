import { StyleSheet } from 'react-native';

import { colors, fontFamilies, fontSizes } from '@/themes';

export const styles = StyleSheet.create({
  label: {
    fontSize: fontSizes.xs,
    color: colors.text.label,
    fontFamily: fontFamilies.semiBold,
    paddingBottom: 8,
  },

  input: {
    color: colors.dark,
    fontSize: fontSizes.sm,
    fontWeight: 500,
    paddingVertical: 12,
    paddingLeft: 12,
    alignItems: 'center',
    flex: 1,
  },

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.input,
    justifyContent: 'space-between',
    paddingRight: 14,
    borderRadius: 16,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  inputError: {
    borderColor: colors.error,
    borderWidth: 1,
  },

  iconContainer: {
    marginLeft: 15,
  },

  error: {
    color: colors.error,
    marginTop: 4,
    fontSize: 12,
  },
});
