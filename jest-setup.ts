// Jest setup file
import '@testing-library/jest-native/extend-expect';

jest.mock('expo-modules-core', () => ({
  requireOptionalNativeModule: jest.fn(() => ({})),
  requireNativeModule: jest.fn(() => ({})),
}));

jest.mock('expo-linking', () => ({
  openSettings: jest.fn(),
}));

jest.mock('expo-device', () => ({
  __esModule: true, // This makes it work with import *
  isDevice: jest.fn().mockImplementation(() => true), // Default implementation
  // Add other exports if your component uses them
  getDeviceTypeAsync: jest.fn(),
  getManufacturerAsync: jest.fn(),
}));

jest.mock('expo-screen-capture', () => ({
  preventScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
  allowScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
  addScreenshotListener: jest.fn().mockReturnValue({ remove: jest.fn() }),
}));

jest.mock('expo-local-authentication', () => ({
  hasHardwareAsync: jest.fn().mockResolvedValue(true),
  isEnrolledAsync: jest.fn().mockResolvedValue(true),
  supportedAuthenticationTypesAsync: jest.fn().mockResolvedValue([1]), // FINGERPRINT
  authenticateAsync: jest.fn().mockResolvedValue({ success: true }),
  AuthenticationType: {
    FINGERPRINT: 1,
    FACIAL_RECOGNITION: 2,
  },
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  signInWithPhoneNumber: jest.fn(() =>
    Promise.resolve({
      user: { uid: 'test-uid' },
    }),
  ),
}));

jest.mock('@/services', () => ({
  biometricAuthService: {
    isBiometricEnabled: jest.fn().mockResolvedValue(false),
    enableBiometric: jest.fn().mockResolvedValue(true),
    disableBiometric: jest.fn().mockResolvedValue(undefined),
    authenticateWithBiometric: jest.fn().mockResolvedValue({ success: false }),
    getStoredUserData: jest.fn().mockResolvedValue({ success: false }),
  },
}));

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
  getAllKeys: jest.fn(),
  multiGet: jest.fn(),
  multiSet: jest.fn(),
  multiRemove: jest.fn(),
}));
