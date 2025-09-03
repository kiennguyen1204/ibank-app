import { TextCustom } from '@/components';
import { colors } from '@/themes';
import { StyleSheet, View } from 'react-native';

const SearchScreen = () => {
  return (
    <View style={styles.container}>
      <TextCustom fontFamily="semiBold" style={styles.title}>
        Coming soon!
      </TextCustom>
      <TextCustom size="sm" style={styles.subtitle}>
        This feature is currently under development.
      </TextCustom>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: colors.text.label,
  },
});

export default SearchScreen;
