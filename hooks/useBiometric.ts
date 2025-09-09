import { useEffect, useState } from 'react';
import * as LocalAuthentication from 'expo-local-authentication';
import { BIOMETRIC_MESSAGES } from '@/constants';
import {
  BIOMETRIC_TYPE_LABELS,
  BIOMETRIC_TYPES,
  BiometricType,
} from '@/constants/biometric';

interface BiometricCapabilities {
  isAvailable: boolean;
  supportedTypes: LocalAuthentication.AuthenticationType[];
  hasHardware: boolean;
  isEnrolled: boolean;
  preferredType: BiometricType | null;
}

interface BiometricResult {
  success: boolean;
  error?: string;
  warning?: string;
}

export const useBiometric = () => {
  const [capabilities, setCapabilities] = useState<BiometricCapabilities>({
    isAvailable: false,
    supportedTypes: [],
    hasHardware: false,
    isEnrolled: false,
    preferredType: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkBiometricCapabilities();
  }, []);

  const checkBiometricCapabilities = async () => {
    try {
      setLoading(true);

      const hasHardware = await LocalAuthentication.hasHardwareAsync();

      if (!hasHardware) {
        setCapabilities({
          isAvailable: false,
          supportedTypes: [],
          hasHardware: false,
          isEnrolled: false,
          preferredType: null,
        });
        return;
      }

      // Check if biometric records are enrolled
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (!isEnrolled) {
        setCapabilities({
          isAvailable: false,
          supportedTypes: [],
          hasHardware: true,
          isEnrolled: false,
          preferredType: null,
        });
        return;
      }

      const supportedTypes =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

      let preferredType: BiometricType | null = null;
      if (
        supportedTypes.includes(
          LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION,
        )
      ) {
        preferredType = BIOMETRIC_TYPES.FACE;
      } else if (
        supportedTypes.includes(
          LocalAuthentication.AuthenticationType.FINGERPRINT,
        )
      ) {
        preferredType = BIOMETRIC_TYPES.FINGERPRINT;
      }

      const isAvailable =
        hasHardware && isEnrolled && supportedTypes.length > 0;

      setCapabilities({
        isAvailable,
        supportedTypes,
        hasHardware,
        isEnrolled,
        preferredType,
      });
    } catch (error) {
      console.error('❌ Error checking biometric capabilities:', error);
      setCapabilities({
        isAvailable: false,
        supportedTypes: [],
        hasHardware: false,
        isEnrolled: false,
        preferredType: null,
      });
    } finally {
      setLoading(false);
    }
  };

  const authenticate = async (options?: {
    promptMessage?: string;
    cancelLabel?: string;
    disableDeviceFallback?: boolean;
  }): Promise<BiometricResult> => {
    try {
      if (!capabilities.isAvailable) {
        return {
          success: false,
          error: BIOMETRIC_MESSAGES.NOT_AVAILABLE_MESSAGE,
        };
      }

      const biometricType = getBiometricTypeLabel(capabilities.preferredType);
      const defaultPromptMessage =
        BIOMETRIC_MESSAGES.AUTHENTICATE_WITH(biometricType);

      const defaultOptions = {
        promptMessage: defaultPromptMessage,
        cancelLabel: BIOMETRIC_MESSAGES.CANCEL,
        disableDeviceFallback: true,
      };

      const authOptions = { ...defaultOptions, ...options };

      if (!options?.promptMessage) {
        authOptions.promptMessage = defaultPromptMessage;
      }

      const result = await LocalAuthentication.authenticateAsync(authOptions);

      if (result.success) {
        return { success: true };
      } else {
        return {
          success: false,
          error: result.error || BIOMETRIC_MESSAGES.AUTH_FAILED_MESSAGE,
          warning: result.warning,
        };
      }
    } catch (error) {
      console.error('❌ Exception during biometric authentication:', error);
      return {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : BIOMETRIC_MESSAGES.AUTH_ERROR_OCCURRED,
      };
    }
  };

  const getBiometricTypeLabel = (type: BiometricType | null): string => {
    switch (type) {
      case BIOMETRIC_TYPES.FACE:
        return BIOMETRIC_TYPE_LABELS.FACE;
      case BIOMETRIC_TYPES.FINGERPRINT:
        return BIOMETRIC_TYPE_LABELS.FINGERPRINT;
      default:
        return BIOMETRIC_TYPE_LABELS.DEFAULT;
    }
  };

  return {
    capabilities,
    loading,
    authenticate,
    getBiometricTypeLabel,
    refreshCapabilities: checkBiometricCapabilities,
  };
};
