import { router } from 'expo-router';
import Toast from 'react-native-toast-message';

// Components
import { RegisterForm, LayoutScreen } from '@/components';

// Interfaces
import { ISignUpFormData, SignUpPayload } from '@/interfaces';

// Constants
import { SUCCESS_MESSAGES, ROUTES, ERROR_MESSAGES } from '@/constants';

// Utils
import { generateCardNumber } from '@/utils';

// Hooks
import { useAuthSignUp } from '@/hooks/useAuth';

const RegisterScreen = () => {
  const { mutateAsync: signUp, isPending } = useAuthSignUp();

  const handleSubmit = (values: ISignUpFormData) => {
    const cardNumber = generateCardNumber();
    const payload: SignUpPayload = {
      email: values.email,
      password: values.password,
      name: values.name,
      phone: values.phone,
      balance: 1000,
      cardNumber: cardNumber,
    };

    signUp(payload, {
      onSuccess: () => {
        Toast.show({
          type: 'success',
          text1: SUCCESS_MESSAGES.REGISTER_SUCCESS,
        });
        router.replace(ROUTES.HOME);
      },
      onError: (error: Error) => {
        const errorMessage = error.message || ERROR_MESSAGES.SIGNUP_FAILED;
        Toast.show({
          type: 'error',
          text1: errorMessage,
        });
      },
    });
  };

  return (
    <LayoutScreen accessibilityLabel="Register screen">
      <RegisterForm onSubmit={handleSubmit} isLoading={isPending} />
    </LayoutScreen>
  );
};

export default RegisterScreen;
