import { StyleSheet } from 'react-native';

// Themes
import { colors } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light,
    padding: 16,
  },

  inputWrapper: {
    marginBottom: 16,
  },

  buttonSection: {
    marginTop: 32,
    paddingBottom: 16,
  },
  confirmButton: {
    backgroundColor: colors.primary,
  },

  error: {
    marginTop: 12,
    color: colors.error,
  },

  getOtpButtonWrapper: {
    flex: 3,
  },

  getOtpButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 0,
  },

  textOtp: {
    marginTop: 16,
  },
});
