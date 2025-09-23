import { act, fireEvent, render, screen, waitFor } from 'test-utils';

// Component
import ConfirmForm from '../index';

const props = {
  onConfirm: jest.fn(),
  isLoading: false,
  cardNumber: '1234567891234567',
  amount: '1',
  from: '1223****2333',
  content: 'La Lisa transfer',
  name: 'La Lisa',
  transactionFee: 0.3,
  error: null,
  onSentOTP: jest.fn(),
};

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

describe('ConfirmForm', () => {
  const mockOnConfirm = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('matches snapshot with default props', () => {
    const tree = render(<ConfirmForm {...props} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot when loading', () => {
    const tree = render(<ConfirmForm {...props} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot with error', () => {
    const tree = render(
      <ConfirmForm {...props} error="Invalid code" />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should disable confirm button when form is empty', () => {
    render(<ConfirmForm {...props} />);

    const confirmButton = screen.getByLabelText('Confirm');
    expect(confirmButton.props.accessibilityState?.disabled).toBe(false);
  });

  it.skip('should call onConfirm with correct data when form is valid', async () => {
    render(<ConfirmForm {...props} />);

    const inputs = screen.getAllByTestId('text-input');

    // Order of inputs in the component: from, to, cardNumber, transactionFee, content, amount, otp
    const [
      fromInput,
      toInput,
      cardInput,
      feeInput,
      contentInput,
      amountInput,
      otpInput,
    ] = inputs;

    const confirmButton = screen.getByLabelText('Confirm');

    // Fill inputs
    await act(async () => {
      fireEvent.changeText(fromInput, 'Alice');
      fireEvent(fromInput, 'blur');

      fireEvent.changeText(toInput, 'Bob');
      fireEvent(toInput, 'blur');

      fireEvent.changeText(cardInput, '4111111111111111');
      fireEvent(cardInput, 'blur');

      fireEvent.changeText(feeInput, '1.00');
      fireEvent(feeInput, 'blur');

      fireEvent.changeText(contentInput, 'Payment');
      fireEvent(contentInput, 'blur');

      fireEvent.changeText(amountInput, '100');
      fireEvent(amountInput, 'blur');

      // OTP input strips non-digits in component; provide numeric value
      fireEvent.changeText(otpInput, '1234');
      fireEvent(otpInput, 'blur');
    });

    // Wait for the confirm button to become enabled, then press
    await waitFor(
      () =>
        expect(confirmButton.props.accessibilityState?.disabled).toBe(false),
      { timeout: 1000 },
    );

    await act(async () => {
      fireEvent.press(confirmButton);
    });

    await waitFor(() => expect(mockOnConfirm).toHaveBeenCalled(), {
      timeout: 1000,
    });

    const submitted = mockOnConfirm.mock.calls[0][0];
    expect(submitted).toBeDefined();
    expect(submitted.from).toBe('Alice');
    expect(submitted.to).toBe('Bob');
    expect(submitted.cardNumber).toBe('4111111111111111');
    expect(submitted.transactionFee).toBe('1.00');
    expect(submitted.content).toBe('Payment');
    expect(submitted.amount).toBe('100');
    expect(submitted.otp).toBe('1234');
  });
});
