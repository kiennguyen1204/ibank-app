import { StyleSheet } from 'react-native';

import { colors, fontFamilies } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
  },
  headerSection: {
    backgroundColor: colors.primary,
    paddingBottom: 40,
  },
  subHeader: {
    color: colors.light,
    paddingTop: 60,
    fontFamily: fontFamilies.semiBold,
    paddingHorizontal: 24,
  },
  headerContainer: {
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 24,
    paddingTop: 32,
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
    width: '100%',
    marginBottom: 16,
  },
  input: {
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    color: colors.text.label,
  },

  passwordContainer: {
    marginTop: 10,
  },

  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotText: {
    textAlign: 'right',
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    color: colors.text.primary,
    marginBottom: 30,
  },
  signInBtn: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingVertical: 18,
    alignItems: 'center',
    width: '100%',
    marginBottom: 32,
  },
  signInText: {
    color: colors.text.reversal,
    fontSize: 16,
    fontFamily: fontFamilies.medium,
  },
  fingerprintContainer: {
    alignItems: 'center',
    marginBottom: 32,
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
});
