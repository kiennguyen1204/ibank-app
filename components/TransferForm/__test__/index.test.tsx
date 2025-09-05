import { act, fireEvent, render, screen, waitFor } from 'test-utils';

import { TransferForm } from '@/components';

jest.mock('expo-image', () => ({
  Image: jest.fn(({ source, style, ...props }) => (
    <img
      src={source.uri}
      style={style}
      {...props}
      data-testid="expo-image-mock"
    />
  )),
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

describe('TransferForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('matches snapshot with default props', () => {
    const tree = render(<TransferForm onSubmit={mockOnSubmit} />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot when loading', () => {
    const tree = render(
      <TransferForm onSubmit={mockOnSubmit} isLoading={true} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should disable confirm button when form is empty', () => {
    render(<TransferForm onSubmit={mockOnSubmit} />);

    const confirmButton = screen.getByLabelText('Confirm');
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);
  });

  it('should call onSubmit with correct data when form is valid', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} />);

    const nameInput = screen.getByPlaceholderText('Name');
    const cardInput = screen.getByPlaceholderText('Card number');
    const amountInput = screen.getByPlaceholderText('$0.00');
    const confirmButton = screen.getByLabelText('Confirm');
    const contentInput = screen.getByPlaceholderText('Content');

    // Fill inputs
    await act(async () => {
      fireEvent.changeText(nameInput, 'John Doe');
      fireEvent(nameInput, 'blur');

      fireEvent.changeText(cardInput, '4111111111111111');
      fireEvent(cardInput, 'blur');

      // amount input in the component strips non-numeric and stores numeric string
      fireEvent.changeText(amountInput, '100');
      fireEvent(amountInput, 'blur');
      fireEvent.changeText(contentInput, 'content text');
      fireEvent(contentInput, 'blur');
    });

    // Now press confirm
    await act(async () => {
      fireEvent.press(confirmButton);
    });

    await waitFor(() => expect(mockOnSubmit).toHaveBeenCalled());

    // Inspect the first call's first argument and validate fields
    const submitted = mockOnSubmit.mock.calls[0][0];
    expect(submitted).toBeDefined();
    expect(submitted.name).toBe('John Doe');
    expect(submitted.cardNumber).toBe('4111111111111111');
    expect(submitted.amount).toBe('100');
    expect(submitted.content).toBe('content text');
  });
});
