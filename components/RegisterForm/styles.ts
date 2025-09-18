import { StyleSheet } from 'react-native';

import { colors, fontFamilies } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.light,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingTop: 32,
    marginTop: 24,
    paddingBottom: 20,
  },

  headerContainer: {
    alignItems: 'flex-start',
    marginBottom: 24,
  },

  welcome: {
    color: colors.primary,
    marginBottom: 6,
    textAlign: 'left',
  },
  lockContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  lockIcon: {
    width: 213,
    height: 165,
  },
  inputContainer: {
    marginBottom: 16,
  },

  inputWrapper: {
    marginBottom: 24,
  },
  input: {
    fontFamily: fontFamilies.medium,
    color: colors.text.label,
  },

  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 12,
    paddingRight: 24, // Ensure text doesn't go to screen edge
  },

  termsInner: {
    flex: 1,
    marginLeft: 12,
    flexShrink: 1, // Allow text to wrap
  },
  termsCheckbox: {
    borderRadius: 4,
    marginTop: 2,
    transform: [{ scale: 0.9 }], // Slightly smaller for better proportion
  },
  termsText: {
    color: colors.dark,
  },
  termsLink: {
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
  },
  signUpBtn: {
    backgroundColor: colors.primary,
    marginBottom: 32,
  },
  signInText: {
    color: colors.text.reversal,
    fontSize: 16,
    fontFamily: fontFamilies.medium,
  },
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  signupLink: {
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
    fontSize: 14,
    marginLeft: 8,
  },
  label: {
    marginBottom: 8,
  },
});
