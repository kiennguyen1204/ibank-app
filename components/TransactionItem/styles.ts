import { colors } from '@/themes';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.light,
    paddingVertical: 14,
    paddingHorizontal: 8,
    borderRadius: 12,
    marginVertical: 2,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    tintColor: colors.light,
  },
  infoContainer: {
    flex: 1,
  },
  title: {
    color: colors.dark,
  },
  status: {
    color: colors.text.label,
    marginTop: 2,
    fontWeight: 'semibold',
  },
  amount: {
    fontWeight: 'bold',
    marginLeft: 8,
    color: colors.dark,
  },
});
