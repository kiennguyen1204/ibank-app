// Mock biometric authentication for emulator testing
import * as LocalAuthentication from 'expo-local-authentication';

export const createMockBiometricAuth = (shouldSucceed: boolean = true) => {
  return {
    authenticateAsync: async (options?: any) => {
      // Simulate authentication delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (shouldSucceed) {
        return { success: true };
      } else {
        return {
          success: false,
          error: 'user_cancel' as LocalAuthentication.LocalAuthenticationError,
        };
      }
    },

    hasHardwareAsync: async () => true,
    isEnrolledAsync: async () => true,
    supportedAuthenticationTypesAsync: async () => [
      LocalAuthentication.AuthenticationType.FINGERPRINT,
    ],
    getEnrolledLevelAsync: async () =>
      LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG,
  };
};

// Development mode toggle
export const useMockBiometric =
  __DEV__ && process.env.EXPO_PUBLIC_MOCK_BIOMETRIC === 'true';
