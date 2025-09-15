import { StyleSheet } from 'react-native';
import { colors, fontFamilies } from '@/themes';

export const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.light,
    paddingHorizontal: 30,
    paddingVertical: 15,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tabItem: {
    flexDirection: 'row',
    paddingHorizontal: 4,
    paddingVertical: 8,
    borderRadius: 20,
  },
  activeTab: {
    backgroundColor: colors.primary,
  },
  tabLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.light,
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.primary,
    gap: 8,
  },
});
