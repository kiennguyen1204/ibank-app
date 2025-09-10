import { StyleSheet } from 'react-native';
import { colors } from '@/themes';
import { SCREEN_WIDTH } from '@/constants';

const cardWidth = (SCREEN_WIDTH - 68) / 3 - 12;

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.light,
    borderRadius: 15,
    width: cardWidth,
    height: cardWidth,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
    marginVertical: 4,
    marginHorizontal: 2,
  },
  iconContainer: {
    marginBottom: 10,
    alignItems: 'center',
  },
  iconImage: {
    width: 25,
    height: 25,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 2,
    width: '90%',
    flexWrap: 'wrap',
  },
});

export default styles;
