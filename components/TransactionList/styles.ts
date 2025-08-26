import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@/constants';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  listContainer: {
    padding: 8,
    borderRadius: 16,
    height: SCREEN_HEIGHT,
    width: SCREEN_WIDTH,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 2,
  },
});
