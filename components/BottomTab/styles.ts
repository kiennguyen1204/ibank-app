import { StyleSheet } from 'react-native';
import { colors } from '@/themes';

export const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.light,
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 23,
    paddingVertical: 8,
    borderRadius: 25,
    gap: 8,
    minWidth: 50,
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.light,
  },
});
