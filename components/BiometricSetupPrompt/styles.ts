import { StyleSheet } from 'react-native';
import { colors } from '@/themes';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 10,
  },
  textLabel: {
    color: colors.text.label,
    fontSize: 12,
    textAlign: 'center',
  },
  touchable: {
    alignItems: 'center',
    marginVertical: 10,
  },
  textPrimary: {
    color: colors.primary,
    fontSize: 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  textSecondary: {
    color: colors.text.label,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default styles;
