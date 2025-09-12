import { renderHook, waitFor } from '@testing-library/react-native';
import * as LocalAuthentication from 'expo-local-authentication';
import { useBiometric } from '../useBiometric';

// Mock expo-local-authentication
jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn(),
  isEnrolledAsync: jest.fn(),
  supportedAuthenticationTypesAsync: jest.fn(),
  authenticateAsync: jest.fn(),
  AuthenticationType: {
    FINGERPRINT: 1,
    FACIAL_RECOGNITION: 2,
  },
}));

const mockLocalAuth = LocalAuthentication as jest.Mocked<
  typeof LocalAuthentication
>;

describe('useBiometric', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useRealTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should initialize with correct capabilities when biometric is available', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(true);
    mockLocalAuth.isEnrolledAsync.mockResolvedValue(true);
    mockLocalAuth.supportedAuthenticationTypesAsync.mockResolvedValue([
      LocalAuthentication.AuthenticationType.FINGERPRINT,
    ]);

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.capabilities.isAvailable).toBe(true);
    expect(result.current.capabilities.hasHardware).toBe(true);
    expect(result.current.capabilities.isEnrolled).toBe(true);
    expect(result.current.capabilities.preferredType).toBe('fingerprint');
  });

  it('should prioritize face recognition over fingerprint', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(true);
    mockLocalAuth.isEnrolledAsync.mockResolvedValue(true);
    mockLocalAuth.supportedAuthenticationTypesAsync.mockResolvedValue([
      LocalAuthentication.AuthenticationType.FINGERPRINT,
      LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
    ]);

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.capabilities.preferredType).toBe('face');
  });

  it('should return unavailable when no hardware', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(false);

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.capabilities.isAvailable).toBe(false);
    expect(result.current.capabilities.hasHardware).toBe(false);
  });

  it('should return unavailable when not enrolled', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(true);
    mockLocalAuth.isEnrolledAsync.mockResolvedValue(false);

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.capabilities.isAvailable).toBe(false);
    expect(result.current.capabilities.isEnrolled).toBe(false);
  });

  it('should authenticate successfully', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(true);
    mockLocalAuth.isEnrolledAsync.mockResolvedValue(true);
    mockLocalAuth.supportedAuthenticationTypesAsync.mockResolvedValue([
      LocalAuthentication.AuthenticationType.FINGERPRINT,
    ]);
    mockLocalAuth.authenticateAsync.mockResolvedValue({ success: true });

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const authResult = await result.current.authenticate();
    expect(authResult.success).toBe(true);
  });

  it('should handle authentication failure', async () => {
    mockLocalAuth.hasHardwareAsync.mockResolvedValue(true);
    mockLocalAuth.isEnrolledAsync.mockResolvedValue(true);
    mockLocalAuth.supportedAuthenticationTypesAsync.mockResolvedValue([
      LocalAuthentication.AuthenticationType.FINGERPRINT,
    ]);
    mockLocalAuth.authenticateAsync.mockResolvedValue({
      success: false,
      error: 'user_cancel',
    });

    const { result } = renderHook(() => useBiometric());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const authResult = await result.current.authenticate();
    expect(authResult.success).toBe(false);
    expect(authResult.error).toBe('user_cancel');
  });

  it('should return correct biometric type labels', async () => {
    const { result } = renderHook(() => useBiometric());

    expect(result.current.getBiometricTypeLabel('face')).toBe('Face ID');
    expect(result.current.getBiometricTypeLabel('fingerprint')).toBe(
      'Touch ID',
    );
    expect(result.current.getBiometricTypeLabel(null)).toBe('Biometric');
  });
});
