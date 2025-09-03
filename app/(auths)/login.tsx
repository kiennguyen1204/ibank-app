import { router } from 'expo-router';
import Toast from 'react-native-toast-message';

// Interfaces
import { SignInPayload } from '@/interfaces';

// Services
import { ERROR_MESSAGES, ROUTES, SUCCESS_MESSAGES } from '@/constants';

// Components
import { LoginForm, LayoutScreen } from '@/components';

// Hooks
import { useAuthSignIn } from '@/hooks/useAuth';

const SignInScreen = () => {
  const { mutate: login, isPending } = useAuthSignIn();

  const handleSubmit = (values: SignInPayload) => {
    login(values, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: SUCCESS_MESSAGES.LOGIN_SUCCESS,
        });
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

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <LoginForm onSubmit={handleSubmit} isLoading={isPending} />
    </LayoutScreen>
  );
};

export default SignInScreen;
