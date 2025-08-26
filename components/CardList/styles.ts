import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  row: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 0,
    marginBottom: 18,
  },
  itemWrapper: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 6,
    maxWidth: '32%',
  },
});

export default styles;
