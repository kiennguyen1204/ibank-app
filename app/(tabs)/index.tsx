import { Button } from '@/components';
import { ROUTES } from '@/constants';
import { useAuthStore } from '@/stores';
import { router } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = () => {
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    router.push(ROUTES.LOGIN);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Button title="Logout" onPress={handleLogout} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600' },
});
export default HomeScreen;
