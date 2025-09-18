import { router } from 'expo-router';
import Toast from 'react-native-toast-message';
import { StyleSheet } from 'react-native';

// Themes
import { colors } from '@/themes';

// Components
import {
  RegisterForm,
  LayoutScreen,
  ScreenCaptureHandler,
  SubHeader,
} from '@/components';

// Interfaces
import { ISignUpFormData, SignUpPayload } from '@/interfaces';

// Constants
import { SUCCESS_MESSAGES, ROUTES, ERROR_MESSAGES } from '@/constants';
import { CARD_TYPES } from '@/mocks/mockCardTypes';

// Utils
import { generateCardNumber } from '@/utils';

// Hooks
import { useAuthSignUp, useCreateCard } from '@/hooks';

// Services
import { biometricAuthService } from '@/services';

const RegisterScreen = () => {
  const { mutateAsync: signUp, isPending } = useAuthSignUp();
  const { mutateAsync: createCard } = useCreateCard();

  const handleSubmit = async (values: ISignUpFormData) => {
    const cardNumber = generateCardNumber();
    const payload: SignUpPayload = {
      email: values.email,
      password: values.password,
      name: values.name,
      phone: values.phone,
    };

    try {
      const signUpResponse = await signUp(payload);

      if (signUpResponse?.user?.id) {
        await createCard({
          name: values.name,
          cardType: CARD_TYPES.PREMIUM,
          cardNumber: cardNumber,
          balance: 1000,
          userId: parseInt(signUpResponse.user.id),
        });
      }

      Toast.show({
        type: 'success',
        text1: SUCCESS_MESSAGES.REGISTER_SUCCESS,
      });

      // Enable biometric for future logins if available
      if (signUpResponse?.accessToken && signUpResponse?.user) {
        biometricAuthService
          .enableBiometric(
            signUpResponse.accessToken,
            signUpResponse.user.id,
            signUpResponse.user,
          )
          .catch(console.error);
      }

      router.replace(ROUTES.HOME);
    } catch (error) {
      const errorMessage =
        (error instanceof Error ? error.message : null) ||
        ERROR_MESSAGES.SIGNUP_FAILED;
      Toast.show({
        type: 'error',
        text1: errorMessage,
      });
    }
  };

  const handleBack = () => router.back();

  return (
    <LayoutScreen accessibilityLabel="Register screen" scrollable={false}>
      <SubHeader
        title="Sign up"
        onBackPress={handleBack}
        style={styles.subHeader}
        titleColor={colors.light}
      />
      <ScreenCaptureHandler style={styles.container}>
        <RegisterForm onSubmit={handleSubmit} isLoading={isPending} />
      </ScreenCaptureHandler>
    </LayoutScreen>
  );
};

const styles = StyleSheet.create({
  subHeader: {
    paddingTop: 60,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
  },
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
});

export default RegisterScreen;
