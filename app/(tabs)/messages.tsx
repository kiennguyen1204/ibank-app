import { TextCustom } from '@/components';
import { View, StyleSheet } from 'react-native';

const Message = () => {
  return (
    <View style={styles.container}>
      <TextCustom style={styles.title}>Message</TextCustom>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600' },
});

export default Message;
