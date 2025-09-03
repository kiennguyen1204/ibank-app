import { View } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';

// Constants
import { ROUTES } from '@/constants';

// Components
import {
  SubHeader,
  LayoutScreen,
  Button,
  Input,
  TextCustom,
} from '@/components';

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();

  const goBack = () => {
    if (segments.length > 1) {
      router.back();
    } else {
      router.replace(ROUTES.FORGOT_PASSWORD);
    }
  };

  const handleSentOTP = () => {
    // Handle later
    router.push(ROUTES.FORGOT_PASSWORD_OTP);
  };

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <View style={styles.container}>
        <SubHeader title="Forgot password" onBackPress={goBack} />

        <View>
          <Input label="Type your phone number" />

          <TextCustom style={styles.text}>
            We texted you a code to verify your phone number
          </TextCustom>

          <Button title="Sent" style={styles.button} onPress={handleSentOTP} />
        </View>
      </View>
    </LayoutScreen>
  );
};

export default ForgotPasswordScreen;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    marginTop: 40,
  },

  text: {
    fontSize: 14,
    marginTop: 24,
  },

  button: {
    marginTop: 32,
  },
});
