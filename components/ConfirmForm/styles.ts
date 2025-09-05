import { StyleSheet } from 'react-native';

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

  input: {
    color: colors.text.label,
    height: 50,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
  },
  label: {
    color: colors.text.label,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  otpRow: {
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: 12,
  },
  otpInput: {
    flex: 7,
    minWidth: 0,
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
