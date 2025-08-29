// Components
import RegisterForm from '@/components/RegisterForm';
import LayoutScreen from '@/components/LayoutScreen';

// Interfaces
import { SignUpPayload } from '@/interfaces';

const RegisterScreen = () => {
  const handleSubmit = (data: SignUpPayload) => {
    // Handle registration logic
  };

  return (
    <LayoutScreen accessibilityLabel="Register screen">
      <RegisterForm onSubmit={handleSubmit} />
    </LayoutScreen>
  );
};

export default RegisterScreen;
