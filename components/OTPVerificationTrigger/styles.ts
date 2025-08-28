import { StyleSheet } from 'react-native';

// Themes
import { colors, fontSizes } from '@/themes';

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
    fontWeight: 600,
    color: colors.text.description,
    marginTop: 24,
  },

  phoneNumber: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: 600,
  },
});
