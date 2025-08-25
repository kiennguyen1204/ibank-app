import { StyleSheet } from 'react-native';

import { colors, fontSizes } from '@/themes';

export const styles = StyleSheet.create({
  label: {
    fontSize: fontSizes.xs,
    marginBottom: 8,
    fontWeight: 600,
    color: colors.text.label,
  },

  input: {
    fontSize: fontSizes.sm,
    fontWeight: 500,
    paddingVertical: 12,
    paddingLeft: 12,
    flex: 1,
    color: colors.text.primary,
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
