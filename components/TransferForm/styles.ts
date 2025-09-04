import { StyleSheet } from 'react-native';

import { colors } from '@/themes';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light,
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 5,
    marginBottom: 20,

    shadowColor: colors.dark,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,

    elevation: 5,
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
  },
  label: {
    color: colors.text.label,
    fontWeight: 'bold',
    marginBottom: 8,
  },
});
