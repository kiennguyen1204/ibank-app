import { useRouter } from 'expo-router';
import Toast from 'react-native-toast-message';

// Interfaces
import { SignInPayload } from '@/interfaces';

// Services
import {
  ERROR_MESSAGES,
  ROUTES,
  SUCCESS_MESSAGES,
  BIOMETRIC_MESSAGES,
} from '@/constants';
import { biometricAuthService } from '@/services/biometricAuth';

// Components
import LoginForm from '@/components/LoginForm';
import LayoutScreen from '@/components/LayoutScreen';
import ScreenCaptureHandler from '@/components/ScreenCaptureHandler';

// Hooks
import { useAuthSignIn } from '@/hooks/useAuth';

// Stores
import { useAuthStore } from '@/stores';

const SignInScreen = () => {
  const { mutate: login, isPending } = useAuthSignIn();

  const router = useRouter();

  const handleSubmit = (values: SignInPayload) => {
    login(values, {
      onSuccess: res => {
        const { accessToken, user } = res || {};

        Toast.show({
          type: 'success',
          text1: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        });

        if (accessToken && user) {
          biometricAuthService
            .enableBiometric(accessToken, user.id, user)
            .catch(console.error);
        }

        router.replace(ROUTES.HOME);
      },
      onError: (error: Error) => {
        const errorMessage = error.message || ERROR_MESSAGES.LOGIN_FAILED;
        Toast.show({
          type: 'error',
          text1: errorMessage,
        });
      },
    });
  };

  const handleBiometricSuccess = async () => {
    try {
      const result = await biometricAuthService.getStoredUserData();

      if (result.success && result.userToken && result.userId && result.user) {
        const { setAccessToken } = useAuthStore.getState();
        await setAccessToken(result.userToken, result.userId, result.user);

        Toast.show({
          type: 'success',
          text1: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        });
        router.replace(ROUTES.HOME);
      } else {
        Toast.show({
          type: 'error',
          text1: BIOMETRIC_MESSAGES.BIOMETRIC_AUTH_FAILED,
          text2: result.error || BIOMETRIC_MESSAGES.AUTH_FAILED_MESSAGE,
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: BIOMETRIC_MESSAGES.AUTH_ERROR_TITLE,
        text2:
          error instanceof Error
            ? error.message
            : BIOMETRIC_MESSAGES.UNKNOWN_ERROR,
      });
    }
  };

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <ScreenCaptureHandler style={{ flex: 1 }}>
        <LoginForm
          onSubmit={handleSubmit}
          isLoading={isPending}
          onBiometricSuccess={handleBiometricSuccess}
        />
      </ScreenCaptureHandler>
    </LayoutScreen>
  );
};

export default SignInScreen;
