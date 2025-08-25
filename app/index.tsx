import { View, StyleSheet } from 'react-native';
import Text from '@/components/common/Text';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text size="lg">Welcome to iBank App!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
