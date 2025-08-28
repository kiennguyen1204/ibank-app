import LoginForm from '@/components/LoginForm';
import { KEYBOARD_BEHAVIOR } from '@/constants';
import { getKeyboardVerticalOffset } from '@/utils';
import { SignInPayload } from '@/interfaces/user';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function SignInScreen() {
  const handleSubmit = (data: SignInPayload) => {
    // Handle sign-in logic
  };

  return (
    <TouchableWithoutFeedback
      onPress={Keyboard.dismiss}
      accessible={false}
      accessibilityLabel="Dismiss keyboard">
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.container}
          behavior={KEYBOARD_BEHAVIOR}
          keyboardVerticalOffset={getKeyboardVerticalOffset(0, 20)}
          accessible
          accessibilityLabel="Login screen">
          <ScrollView
            contentContainerStyle={styles.flexGrow}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            style={styles.scroll}
            accessible
            accessibilityLabel="Login form container">
            <LoginForm onSubmit={handleSubmit} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scroll: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  flexGrow: {
    flexGrow: 1,
  },
});
