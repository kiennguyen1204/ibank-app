// Unmock the biometric service for unit testing
jest.unmock('@/services/biometricAuth');

import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import { TUser } from '@/interfaces';

// Mock the modules
jest.mock('expo-secure-store', () => ({
  getItemAsync: jest.fn(),
  setItemAsync: jest.fn(),
  deleteItemAsync: jest.fn(),
}));

jest.mock('expo-local-authentication', () => ({
  authenticateAsync: jest.fn(),
}));

const mockSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;
const mockLocalAuthentication = LocalAuthentication as jest.Mocked<
  typeof LocalAuthentication
>;

// Import after mocking
import { biometricAuthService } from '../biometricAuth';

describe('BiometricAuthService', () => {
  // Mock user data for testing
  const mockUserToken = 'test-token-123';
  const mockUserId = 'user-123';
  const mockUser: Omit<TUser, 'password'> = {
    id: 'user-123',
    email: 'test@example.com',
    name: 'Test User',
    phone: '+1234567890',
    avatar: 'https://example.com/avatar.jpg',
  };

  beforeEach(() => {
    jest.clearAllMocks();
    // Reset console.error mock
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('isBiometricEnabled', () => {
    it('should return true when biometric is enabled', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('true');

      const result = await biometricAuthService.isBiometricEnabled();

      expect(result).toBe(true);
      expect(mockSecureStore.getItemAsync).toHaveBeenCalledWith(
        'biometric_enabled',
      );
    });

    it('should return false when biometric is not enabled', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('false');

      const result = await biometricAuthService.isBiometricEnabled();

      expect(result).toBe(false);
      expect(mockSecureStore.getItemAsync).toHaveBeenCalledWith(
        'biometric_enabled',
      );
    });

    it('should return false when biometric status is null', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue(null);

      const result = await biometricAuthService.isBiometricEnabled();

      expect(result).toBe(false);
      expect(mockSecureStore.getItemAsync).toHaveBeenCalledWith(
        'biometric_enabled',
      );
    });

    it('should return false and log error when SecureStore throws', async () => {
      const error = new Error('SecureStore error');
      mockSecureStore.getItemAsync.mockRejectedValue(error);

      const result = await biometricAuthService.isBiometricEnabled();

      expect(result).toBe(false);
      expect(console.error).toHaveBeenCalledWith(
        'Error checking biometric enabled status:',
        error,
      );
    });
  });

  describe('enableBiometric', () => {
    it('should enable biometric successfully when authentication succeeds', async () => {
      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: true,
      });
      mockSecureStore.setItemAsync.mockResolvedValue();

      const result = await biometricAuthService.enableBiometric(
        mockUserToken,
        mockUserId,
        mockUser,
      );

      expect(result).toBe(true);
      expect(mockLocalAuthentication.authenticateAsync).toHaveBeenCalledWith({
        promptMessage: 'Enable biometric login',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });

      const expectedUserData = {
        userToken: mockUserToken,
        userId: mockUserId,
        user: mockUser,
      };

      expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith(
        'biometric_user_data',
        JSON.stringify(expectedUserData),
      );
      expect(mockSecureStore.setItemAsync).toHaveBeenCalledWith(
        'biometric_enabled',
        'true',
      );
    });

    it('should return false when authentication fails', async () => {
      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: false,
        error: 'User cancelled',
      } as any);

      const result = await biometricAuthService.enableBiometric(
        mockUserToken,
        mockUserId,
        mockUser,
      );

      expect(result).toBe(false);
      expect(mockSecureStore.setItemAsync).not.toHaveBeenCalled();
    });

    it('should return false and log error when authentication throws', async () => {
      const error = new Error('Authentication error');
      mockLocalAuthentication.authenticateAsync.mockRejectedValue(error);

      const result = await biometricAuthService.enableBiometric(
        mockUserToken,
        mockUserId,
        mockUser,
      );

      expect(result).toBe(false);
      expect(console.error).toHaveBeenCalledWith(
        'Error enabling biometric:',
        error,
      );
    });

    it('should return false and log error when SecureStore throws', async () => {
      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: true,
      });
      const error = new Error('SecureStore error');
      mockSecureStore.setItemAsync.mockRejectedValue(error);

      const result = await biometricAuthService.enableBiometric(
        mockUserToken,
        mockUserId,
        mockUser,
      );

      expect(result).toBe(false);
      expect(console.error).toHaveBeenCalledWith(
        'Error enabling biometric:',
        error,
      );
    });
  });

  describe('disableBiometric', () => {
    it('should disable biometric successfully', async () => {
      mockSecureStore.deleteItemAsync.mockResolvedValue();

      await biometricAuthService.disableBiometric();

      expect(mockSecureStore.deleteItemAsync).toHaveBeenCalledWith(
        'biometric_user_data',
      );
      expect(mockSecureStore.deleteItemAsync).toHaveBeenCalledWith(
        'biometric_enabled',
      );
    });

    it('should log error when SecureStore throws', async () => {
      const error = new Error('SecureStore error');
      mockSecureStore.deleteItemAsync.mockRejectedValue(error);

      await biometricAuthService.disableBiometric();

      expect(console.error).toHaveBeenCalledWith(
        'Error disabling biometric:',
        error,
      );
    });
  });

  describe('authenticateWithBiometric', () => {
    it('should authenticate successfully when biometric is enabled and authentication succeeds', async () => {
      // Mock biometric enabled
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled
        .mockResolvedValueOnce(
          JSON.stringify({
            userToken: mockUserToken,
            userId: mockUserId,
            user: mockUser,
          }),
        ); // for stored user data

      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: true,
      });

      const result = await biometricAuthService.authenticateWithBiometric();

      expect(result).toEqual({
        success: true,
        userToken: mockUserToken,
        userId: mockUserId,
        user: mockUser,
      });

      expect(mockLocalAuthentication.authenticateAsync).toHaveBeenCalledWith({
        promptMessage: 'Sign in with biometric',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });
    });

    it('should return error when biometric is not enabled', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('false');

      const result = await biometricAuthService.authenticateWithBiometric();

      expect(result).toEqual({
        success: false,
        error: 'Biometric authentication is not enabled',
      });

      expect(mockLocalAuthentication.authenticateAsync).not.toHaveBeenCalled();
    });

    it('should return error when authentication fails', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('true');
      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: false,
        error: 'Authentication failed',
      } as any);

      const result = await biometricAuthService.authenticateWithBiometric();

      expect(result).toEqual({
        success: false,
        error: 'Authentication failed',
      });
    });

    it('should return error when no stored credentials found', async () => {
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled
        .mockResolvedValueOnce(null); // for stored user data

      mockLocalAuthentication.authenticateAsync.mockResolvedValue({
        success: true,
      });

      const result = await biometricAuthService.authenticateWithBiometric();

      expect(result).toEqual({
        success: false,
        error: 'No stored credentials found',
      });
    });

    it('should handle errors gracefully and return error message', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('true');
      const error = new Error('Unexpected error');
      mockLocalAuthentication.authenticateAsync.mockRejectedValue(error);

      const result = await biometricAuthService.authenticateWithBiometric();

      expect(result).toEqual({
        success: false,
        error: 'Unexpected error',
      });
      expect(console.error).toHaveBeenCalledWith(
        'Error during biometric authentication:',
        error,
      );
    });
  });

  describe('getStoredUserData', () => {
    it('should return stored user data when biometric is enabled', async () => {
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled
        .mockResolvedValueOnce(
          JSON.stringify({
            userToken: mockUserToken,
            userId: mockUserId,
            user: mockUser,
          }),
        ); // for stored user data

      const result = await biometricAuthService.getStoredUserData();

      expect(result).toEqual({
        success: true,
        userToken: mockUserToken,
        userId: mockUserId,
        user: mockUser,
      });
    });

    it('should return error when biometric is not enabled', async () => {
      mockSecureStore.getItemAsync.mockResolvedValue('false');

      const result = await biometricAuthService.getStoredUserData();

      expect(result).toEqual({
        success: false,
        error: 'Biometric authentication is not enabled',
      });
    });

    it('should return error when no stored credentials found', async () => {
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled
        .mockResolvedValueOnce(null); // for stored user data

      const result = await biometricAuthService.getStoredUserData();

      expect(result).toEqual({
        success: false,
        error: 'No stored credentials found',
      });
    });

    it('should handle errors gracefully and return error message', async () => {
      // Mock biometric as enabled first so we get to the SecureStore call
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled check
        .mockRejectedValueOnce(new Error('Unexpected error')); // for getStoredUserData call

      const result = await biometricAuthService.getStoredUserData();

      expect(result).toEqual({
        success: false,
        error: 'Unexpected error',
      });
      expect(console.error).toHaveBeenCalledWith(
        'Error getting stored user data:',
        expect.any(Error),
      );
    });

    it('should handle JSON parse errors', async () => {
      mockSecureStore.getItemAsync
        .mockResolvedValueOnce('true') // for isBiometricEnabled
        .mockResolvedValueOnce('invalid-json'); // for stored user data

      const result = await biometricAuthService.getStoredUserData();

      expect(result.success).toBe(false);
      expect(result.error).toContain('not valid JSON');
    });
  });
});
