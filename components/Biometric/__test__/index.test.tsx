import { render, fireEvent } from '@testing-library/react-native';
import Biometric from '../index';

// Mock the useBiometric hook
const mockUseBiometric = {
  capabilities: {
    isAvailable: true,
    preferredType: 'fingerprint' as 'fingerprint' | 'face' | null,
  },
  authenticate: jest.fn(),
};

jest.mock('@/hooks', () => ({
  useBiometric: () => mockUseBiometric,
}));

describe('Biometric', () => {
  beforeEach(() => {
    // Reset to default mock state
    mockUseBiometric.capabilities.isAvailable = true;
    mockUseBiometric.capabilities.preferredType = 'fingerprint';
  });

  it('renders FingerprintIcon by default', () => {
    const { getByTestId } = render(<Biometric autoDetectMode={false} />);
    expect(getByTestId('fingerprint-icon')).toBeTruthy();
  });

  it('renders FaceIdIcon when mode is face', () => {
    const { getByTestId } = render(
      <Biometric mode="face" autoDetectMode={false} />,
    );
    expect(getByTestId('faceid-icon')).toBeTruthy();
  });

  it('applies custom style to View', () => {
    const style = { backgroundColor: 'red' };
    const { getByTestId } = render(
      <Biometric style={style} autoDetectMode={false} />,
    );
    const view = getByTestId('biometric-view');
    expect(view.props.style).toMatchObject(style);
  });

  it('does not render when autoDetectMode is true and biometric is not available', () => {
    // Update mock to return unavailable
    mockUseBiometric.capabilities.isAvailable = false;
    mockUseBiometric.capabilities.preferredType = null;

    const { queryByTestId } = render(<Biometric autoDetectMode={true} />);
    expect(queryByTestId('biometric-view')).toBeNull();
  });

  it('auto-detects face id when available', () => {
    mockUseBiometric.capabilities.preferredType = 'face';

    const { getByTestId } = render(<Biometric autoDetectMode={true} />);
    expect(getByTestId('faceid-icon')).toBeTruthy();
  });

  describe('Touch functionality', () => {
    it('renders TouchableOpacity when onPress is provided', () => {
      const onPress = jest.fn();
      const { getByTestId } = render(
        <Biometric onPress={onPress} autoDetectMode={false} />,
      );
      expect(getByTestId('biometric-touchable')).toBeTruthy();
    });

    it('renders TouchableOpacity when onAuthSuccess is provided', () => {
      const onAuthSuccess = jest.fn();
      const { getByTestId } = render(
        <Biometric onAuthSuccess={onAuthSuccess} autoDetectMode={false} />,
      );
      expect(getByTestId('biometric-touchable')).toBeTruthy();
    });

    it('calls onPress when provided and does not authenticate', async () => {
      const onPress = jest.fn();
      const { getByTestId } = render(
        <Biometric onPress={onPress} autoDetectMode={false} />,
      );

      const touchable = getByTestId('biometric-touchable');
      fireEvent.press(touchable);

      expect(onPress).toHaveBeenCalled();
      expect(mockUseBiometric.authenticate).not.toHaveBeenCalled();
    });

    it('calls onAuthSuccess when authentication succeeds', async () => {
      const onAuthSuccess = jest.fn();
      mockUseBiometric.authenticate.mockResolvedValue({ success: true });

      const { getByTestId } = render(
        <Biometric onAuthSuccess={onAuthSuccess} autoDetectMode={false} />,
      );

      const touchable = getByTestId('biometric-touchable');
      fireEvent.press(touchable);

      // Wait for the async operation to complete
      await new Promise(resolve => setTimeout(resolve, 10));

      expect(onAuthSuccess).toHaveBeenCalled();
    });

    it('calls onAuthError when authentication fails', async () => {
      const onAuthError = jest.fn();
      mockUseBiometric.authenticate.mockResolvedValue({
        success: false,
        error: 'Authentication failed',
      });

      const { getByTestId } = render(
        <Biometric onAuthError={onAuthError} autoDetectMode={false} />,
      );

      const touchable = getByTestId('biometric-touchable');
      fireEvent.press(touchable);

      // Wait for the async operation to complete
      await new Promise(resolve => setTimeout(resolve, 10));

      expect(onAuthError).toHaveBeenCalledWith('Authentication failed');
    });

    it('is disabled when biometric is not available', () => {
      mockUseBiometric.capabilities.isAvailable = false;

      const onPress = jest.fn();
      const { getByTestId } = render(
        <Biometric onPress={onPress} autoDetectMode={false} />,
      );

      const touchable = getByTestId('biometric-touchable');
      expect(touchable.props.accessibilityState?.disabled).toBe(true);
    });

    it('is disabled when disabled prop is true', () => {
      const onPress = jest.fn();
      const { getByTestId } = render(
        <Biometric onPress={onPress} disabled={true} autoDetectMode={false} />,
      );

      const touchable = getByTestId('biometric-touchable');
      expect(touchable.props.accessibilityState?.disabled).toBe(true);
    });
  });
});

describe('Props handling', () => {
  it('uses defaultMode when mode is not provided and autoDetectMode is false', () => {
    mockUseBiometric.capabilities.preferredType = null;

    const { getByTestId } = render(
      <Biometric defaultMode="face" autoDetectMode={false} />,
    );

    expect(getByTestId('faceid-icon')).toBeTruthy();
  });

  it('prioritizes mode over defaultMode when provided', () => {
    const { getByTestId } = render(
      <Biometric
        mode="face"
        defaultMode="fingerprint"
        autoDetectMode={false}
      />,
    );

    expect(getByTestId('faceid-icon')).toBeTruthy();
  });

  it('prioritizes autoDetectMode over explicit mode when autoDetectMode is true', () => {
    mockUseBiometric.capabilities.preferredType = 'face';

    const { getByTestId } = render(
      <Biometric mode="fingerprint" autoDetectMode={true} />,
    );

    expect(getByTestId('faceid-icon')).toBeTruthy();
  });
});
