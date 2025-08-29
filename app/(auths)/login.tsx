// Components
import LoginForm from '@/components/LoginForm';
import LayoutScreen from '@/components/LayoutScreen';

// Interface@/components/LayoutScreen
import { SignInPayload } from '@/interfaces/user';

const SignInScreen = () => {
  const handleSubmit = (data: SignInPayload) => {
    // Handle sign-in logic
  };

  return (
    <LayoutScreen accessibilityLabel="Login screen">
      <LoginForm onSubmit={handleSubmit} />
    </LayoutScreen>
  );
};

export default SignInScreen;
