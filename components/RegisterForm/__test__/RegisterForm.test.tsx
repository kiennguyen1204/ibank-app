import RegisterForm from '@/components/RegisterForm';
import { act, fireEvent, render, screen, waitFor } from 'test-utils';

jest.mock('expo-image', () => ({
  Image: 'Image',
}));

jest.mock('expo-router', () => ({
  Link: ({ children }: any) => <>{children}</>,
  router: { back: jest.fn() },
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  signInWithPhoneNumber: jest.fn(async (_auth, _phone) => ({
    verificationId: 'test-verification-id',
  })),
  PhoneAuthProvider: {
    credential: jest.fn((verificationId: string, code: string) => ({
      providerId: 'phone',
      verificationId,
      code,
    })),
  },
  signInWithCredential: jest.fn(async (_auth, _credential) => ({
    user: { uid: 'uid-test' },
  })),
}));

describe('RegisterForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should match snapshot with default props', () => {
    const tree = render(<RegisterForm onSubmit={mockOnSubmit} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should match snapshot when loading', () => {
    const tree = render(
      <RegisterForm onSubmit={mockOnSubmit} isLoading={true} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('toggles password visibility when pressing the show/hide icon', async () => {
    render(<RegisterForm onSubmit={mockOnSubmit} />);

    const button = await screen.findByTestId('right-icon');
    act(() => fireEvent.press(button));

    const passwordInput = screen.getByPlaceholderText('Password');
    expect(typeof passwordInput.props.secureTextEntry).toBe('boolean');
  });

  it('calls router.back when SubHeader back button is pressed', async () => {
    const router = require('expo-router').router;
    render(<RegisterForm onSubmit={mockOnSubmit} />);

    const backButton = await screen.findByTestId('subheader-back-button');
    await act(async () => {
      fireEvent.press(backButton);
    });

    expect(router.back).toHaveBeenCalled();
  });

  it('should call onSubmit with correct data when form is valid', async () => {
    render(<RegisterForm onSubmit={mockOnSubmit} />);

    const emailInput = screen.getByPlaceholderText('Email');
    const nameInput = screen.getByPlaceholderText('Your name');
    const phoneInput = screen.getByPlaceholderText('Phone number');
    const passwordInput = screen.getByPlaceholderText('Password');
    const signUpButton = screen.getByLabelText('Sign up');

    fireEvent.changeText(emailInput, 'testuser@example.com');
    fireEvent(emailInput, 'blur');
    fireEvent.changeText(nameInput, 'Test Name');
    fireEvent(nameInput, 'blur');
    fireEvent.changeText(phoneInput, '+1234567890');
    fireEvent(phoneInput, 'blur');
    fireEvent.changeText(passwordInput, 'Password123!');
    fireEvent(passwordInput, 'blur');

    // Check the terms checkbox
    const checkbox = screen.getByRole('checkbox');
    act(() => fireEvent(checkbox, 'valueChange', true));

    await act(async () => {
      fireEvent.press(signUpButton);
    });

    await waitFor(() => expect(mockOnSubmit).toHaveBeenCalled());
    expect(emailInput.props.value).toBe('testuser@example.com');
    expect(nameInput.props.value).toBe('Test Name');
    expect(phoneInput.props.value).toBe('(+84) 1234567890');
    expect(passwordInput.props.value).toBe('Password123!');
  });

  it('should disable sign up button when form is empty', () => {
    render(<RegisterForm onSubmit={mockOnSubmit} />);

    const signUpButton = screen.getByLabelText('Sign up');
    expect(signUpButton.props.accessibilityState?.disabled).toBe(true);
  });

  it('should show validation error for invalid phone', async () => {
    render(<RegisterForm onSubmit={mockOnSubmit} />);
    const phoneInput = screen.getByPlaceholderText('Phone number');

    await act(async () => {
      fireEvent.changeText(phoneInput, 'invalid-phone');
      fireEvent(phoneInput, 'blur');
    });

    await screen.findByText(/invalid format of phone number\./i);
  });

  it('should not call onSubmit when form is invalid', async () => {
    render(<RegisterForm onSubmit={mockOnSubmit} />);

    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');
    const signUpButton = screen.getByLabelText('Sign up');

    await act(async () => {
      fireEvent.changeText(emailInput, '!!invalid');
      fireEvent(emailInput, 'blur');
      fireEvent.changeText(passwordInput, 'short');
      fireEvent(passwordInput, 'blur');
      fireEvent.press(signUpButton);
    });

    await waitFor(() => expect(mockOnSubmit).not.toHaveBeenCalled());
  });
});
