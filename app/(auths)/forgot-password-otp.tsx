import { View } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams, useRouter, useSegments } from 'expo-router';
import { StyleSheet } from 'react-native';

// Constants
import { OTP_NUMBER, ROUTES } from '@/constants';

// Themes
import { colors } from '@/themes';

// Hooks
import { useFirebasePhoneAuth } from '@/hooks';

// Components
import {
  OTPVerificationTrigger,
  SubHeader,
  LayoutScreen,
  Button,
  TextCustom,
} from '@/components';

const ForgotPasswordScreen = () => {
  const router = useRouter();
  const segments = useSegments();
  const { phone } = useLocalSearchParams<{ phone: string }>();

  const { confirmOtp, sending, sendOtp, isLoading, error } =
    useFirebasePhoneAuth();

  const [code, setCode] = useState<string>('');

  const goBack = () => {
    if (segments.length > 1) router.back();
    else router.replace(ROUTES.LOGIN);
  };

  useEffect(() => {
    if (phone) {
      sendOtp(phone);
    }
  }, [phone]);

  const handleSubmit = async () => {
    if (!code || code.length < OTP_NUMBER) return;
    const ok = await confirmOtp(code);

    if (ok) {
      // TODO: handle later
      console.log('OTP OK -> go change password', code);
    }
  };

  const handleResend = async () => {
    // TODO: handle later
  };

  return (
    <LayoutScreen accessibilityLabel="Forgot password screen">
      <View style={styles.container}>
        <SubHeader title="Forgot password" onBackPress={goBack} />

        <View style={styles.otpWrapper}>
          <OTPVerificationTrigger
            label="Type the 6-digit code"
            buttonText="Resend"
            phoneNumber={phone}
            isDescription
            onResend={handleResend}
            value={code}
            onChangeText={setCode}
            disabledResend={sending}
          />

          {!!error && (
            <TextCustom size="xs" style={styles.error}>
              {error}
            </TextCustom>
          )}

          <Button
            title="Change password"
            style={styles.button}
            onPress={handleSubmit}
            disabled={!code || code.length < OTP_NUMBER || isLoading}
            isLoading={isLoading}
          />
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
    borderRadius: 12,
  },
  button: {
    marginTop: 24,
  },
  error: {
    marginTop: 12,
    color: colors.error,
  },
});
