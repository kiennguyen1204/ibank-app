import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import { TUser } from '@/interfaces';

const BIOMETRIC_STORAGE_KEY = 'biometric_user_data';
const BIOMETRIC_ENABLED_KEY = 'biometric_enabled';

export interface BiometricAuthService {
  isBiometricEnabled: () => Promise<boolean>;
  enableBiometric: (
    userToken: string,
    userId: string,
    user: Omit<TUser, 'password'>,
  ) => Promise<boolean>;
  disableBiometric: () => Promise<void>;
  authenticateWithBiometric: () => Promise<{
    success: boolean;
    userToken?: string;
    userId?: string;
    user?: Omit<TUser, 'password'>;
    error?: string;
  }>;
  getStoredUserData: () => Promise<{
    success: boolean;
    userToken?: string;
    userId?: string;
    user?: Omit<TUser, 'password'>;
    error?: string;
  }>;
}

class BiometricAuthServiceImpl implements BiometricAuthService {
  async isBiometricEnabled(): Promise<boolean> {
    try {
      const enabled = await SecureStore.getItemAsync(BIOMETRIC_ENABLED_KEY);
      return enabled === 'true';
    } catch (error) {
      console.error('Error checking biometric enabled status:', error);
      return false;
    }
  }

  async enableBiometric(
    userToken: string,
    userId: string,
    user: Omit<TUser, 'password'>,
  ): Promise<boolean> {
    try {
      // First verify user can authenticate with biometric
      const authResult = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Enable biometric login',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });

      if (!authResult.success) {
        return false;
      }

      // Store the complete user data securely
      const userData = {
        userToken,
        userId,
        user,
      };
      await SecureStore.setItemAsync(
        BIOMETRIC_STORAGE_KEY,
        JSON.stringify(userData),
      );
      await SecureStore.setItemAsync(BIOMETRIC_ENABLED_KEY, 'true');

      return true;
    } catch (error) {
      console.error('Error enabling biometric:', error);
      return false;
    }
  }

  async disableBiometric(): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(BIOMETRIC_STORAGE_KEY);
      await SecureStore.deleteItemAsync(BIOMETRIC_ENABLED_KEY);
    } catch (error) {
      console.error('Error disabling biometric:', error);
    }
  }

  async authenticateWithBiometric(): Promise<{
    success: boolean;
    userToken?: string;
    userId?: string;
    user?: Omit<TUser, 'password'>;
    error?: string;
  }> {
    try {
      // Check if biometric is enabled
      const isEnabled = await this.isBiometricEnabled();
      if (!isEnabled) {
        return {
          success: false,
          error: 'Biometric authentication is not enabled',
        };
      }

      // Authenticate with biometric
      const authResult = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Sign in with biometric',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });

      if (!authResult.success) {
        return {
          success: false,
          error: (authResult as any).error || 'Authentication failed',
        };
      }

      // Get stored user data
      const userData = await SecureStore.getItemAsync(BIOMETRIC_STORAGE_KEY);
      if (!userData) {
        return { success: false, error: 'No stored credentials found' };
      }

      const { userToken, userId, user } = JSON.parse(userData);
      return { success: true, userToken, userId, user };
    } catch (error) {
      console.error('Error during biometric authentication:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Authentication error',
      };
    }
  }

  async getStoredUserData(): Promise<{
    success: boolean;
    userToken?: string;
    userId?: string;
    user?: Omit<TUser, 'password'>;
    error?: string;
  }> {
    try {
      // Check if biometric is enabled
      const isEnabled = await this.isBiometricEnabled();
      if (!isEnabled) {
        return {
          success: false,
          error: 'Biometric authentication is not enabled',
        };
      }

      // Get stored user data without additional authentication
      const userData = await SecureStore.getItemAsync(BIOMETRIC_STORAGE_KEY);
      if (!userData) {
        return { success: false, error: 'No stored credentials found' };
      }

      const { userToken, userId, user } = JSON.parse(userData);
      return { success: true, userToken, userId, user };
    } catch (error) {
      console.error('Error getting stored user data:', error);
      return {
        success: false,
        error:
          error instanceof Error ? error.message : 'Error retrieving user data',
      };
    }
  }
}

export const biometricAuthService = new BiometricAuthServiceImpl();
