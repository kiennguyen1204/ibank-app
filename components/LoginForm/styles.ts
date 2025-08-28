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
    paddingTop: 60,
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
  inputError: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginBottom: 16,
    marginLeft: 18,
  },
  passwordContainer: {
    marginTop: 10,
  },
  eyeBtn: {
    position: 'absolute',
    right: 18,
    top: 18,
    padding: 4,
  },
  eyeText: {
    fontSize: 20,
    color: '#C4C4C4',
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
    backgroundColor: '#B4A7E5',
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
  signupText: {
    color: '#666',
    fontSize: 16,
  },
  signupLink: {
    color: colors.primary,
    fontFamily: fontFamilies.semiBold,
    fontSize: 14,
    marginLeft: 8,
  },
});
