import { View } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';

// Constants
import { ROUTES } from '@/constants';

// Components
import {
  OTPVerificationTrigger,
  SubHeader,
  LayoutScreen,
  Button,
} from '@/components';

// Themes
import { colors } from '@/themes';

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();

  const goBack = () => {
    if (segments.length > 1) {
      router.back();
    } else {
      router.replace(ROUTES.LOGIN);
    }
  };

  const handleSentOTP = () => {
    // Handle later
  };

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <View style={styles.container}>
        <SubHeader title="Forgot password" onBackPress={goBack} />

        <View style={styles.otpWrapper}>
          <OTPVerificationTrigger
            label="Type a code"
            onSubmit={handleSentOTP}
            buttonText="Resent"
            phoneNumber="(+84) 0398829xxx" // TODO: handle later
            isDescription
          />

          <Button title="Change password" style={styles.button} />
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

  otpWrapper: {
    padding: 16,
    backgroundColor: colors.light,
  },

  button: {
    marginTop: 32,
  },
});
