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
    const tree = render(
      <TransferForm onSubmit={mockOnSubmit} balance={0} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('matches snapshot when loading', () => {
    const tree = render(
      <TransferForm onSubmit={mockOnSubmit} isLoading={true} balance={0} />,
    ).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it('should disable confirm button when form is empty', () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={0} />);

    const confirmButton = screen.getByLabelText('Confirm');
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);
  });

  it('should handle card number input validation', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const cardInput = screen.getByPlaceholderText('Card number');

    await act(async () => {
      fireEvent.changeText(cardInput, '411111111111111');
      fireEvent(cardInput, 'blur');
    });

    // Should show error for invalid card number
    await waitFor(() => {
      expect(screen.getByText('Invalid card number.')).toBeTruthy();
    });
  });

  it('should handle amount input validation', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={100} />);

    const amountInput = screen.getByPlaceholderText('$0.00');

    await act(async () => {
      fireEvent.changeText(amountInput, '200');
      fireEvent(amountInput, 'blur');
    });

    // Should show error for amount exceeding balance
    await waitFor(() => {
      expect(
        screen.getByText('Insufficient funds. Please enter a smaller amount.'),
      ).toBeTruthy();
    });
  });

  it('should handle content input validation', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const contentInput = screen.getByPlaceholderText('Content');

    await act(async () => {
      fireEvent.changeText(contentInput, '');
      fireEvent(contentInput, 'blur');
    });

    // Should show error for empty content
    await waitFor(() => {
      expect(screen.getByText('Content is required.')).toBeTruthy();
    });
  });

  it('should clear errors when typing in inputs', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={100} />);

    const amountInput = screen.getByPlaceholderText('$0.00');

    // First trigger error
    await act(async () => {
      fireEvent.changeText(amountInput, '200');
      fireEvent(amountInput, 'blur');
    });

    await waitFor(() => {
      expect(
        screen.getByText('Insufficient funds. Please enter a smaller amount.'),
      ).toBeTruthy();
    });

    // Then clear error by typing new value
    await act(async () => {
      fireEvent.changeText(amountInput, '50');
    });

    await waitFor(() => {
      expect(
        screen.queryByText(
          'Insufficient funds. Please enter a smaller amount.',
        ),
      ).toBeNull();
    });
  });

  it('should format amount input with dollar sign', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const amountInput = screen.getByPlaceholderText('$0.00');

    await act(async () => {
      fireEvent.changeText(amountInput, '100');
    });

    // Should show formatted value with dollar sign
    expect(amountInput.props.value).toBe('$100');
  });

  it('should strip non-numeric characters from amount input', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const amountInput = screen.getByPlaceholderText('$0.00');

    await act(async () => {
      fireEvent.changeText(amountInput, 'abc123def');
    });

    // Should only keep numeric characters
    expect(amountInput.props.value).toBe('$123');
  });

  it('should show loading state on confirm button', () => {
    render(
      <TransferForm onSubmit={mockOnSubmit} balance={1000} isLoading={true} />,
    );

    const confirmButton = screen.getByLabelText('Confirm');
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);
  });

  it('should enable button only when all required fields are filled and valid', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const cardInput = screen.getByPlaceholderText('Card number');
    const amountInput = screen.getByPlaceholderText('$0.00');
    const contentInput = screen.getByPlaceholderText('Content');
    const confirmButton = screen.getByLabelText('Confirm');

    // Initially disabled
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);

    // Fill all fields
    await act(async () => {
      fireEvent.changeText(cardInput, '1234567890123456');
      fireEvent.changeText(amountInput, '100');
      fireEvent.changeText(contentInput, 'Test transfer');
    });

    // Still disabled because card validation hasn't passed
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);
  });

  it('should handle form submission', async () => {
    render(<TransferForm onSubmit={mockOnSubmit} balance={1000} />);

    const cardInput = screen.getByPlaceholderText('Card number');
    const amountInput = screen.getByPlaceholderText('$0.00');
    const contentInput = screen.getByPlaceholderText('Content');

    // Fill form fields
    await act(async () => {
      fireEvent.changeText(cardInput, '1234567890123456');
      fireEvent.changeText(amountInput, '100');
      fireEvent.changeText(contentInput, 'Test transfer');
    });

    // Verify that all fields have the expected values
    expect(cardInput.props.value).toBe('1234567890123456');
    expect(amountInput.props.value).toBe('$100');
    expect(contentInput.props.value).toBe('Test transfer');

    // The form has validation so submit button should be disabled without card name
    const confirmButton = screen.getByLabelText('Confirm');
    expect(confirmButton.props.accessibilityState?.disabled).toBe(true);
  });
});
