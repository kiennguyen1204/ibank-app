import { render } from '@testing-library/react-native';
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
