import { View, StyleSheet } from 'react-native';
import { TextCustom } from '@/components';

export default function Index() {
  return (
    <View style={styles.container}>
      <TextCustom size="lg">Welcome to iBank App!</TextCustom>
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
