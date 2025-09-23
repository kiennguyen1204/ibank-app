// Jest setup file
import '@testing-library/jest-native/extend-expect';

// Suppress act warnings for testing
const originalError = console.error;
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: An update to')
    ) {
      return;
    }
    return originalError.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
});

// Global cleanup function
afterEach(() => {
  jest.clearAllMocks();
});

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

// Mock biometricAuthService
jest.mock('@/services/biometricAuth', () => ({
  biometricAuthService: {
    isBiometricEnabled: jest.fn(() => Promise.resolve(false)),
    enableBiometric: jest.fn(),
    disableBiometric: jest.fn(),
    authenticateWithBiometric: jest.fn(),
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

// Mock SSL Pinning service to prevent async issues in tests
jest.mock('@/services/sslPinning', () => ({
  SSLPinningService: jest.fn().mockImplementation(() => ({
    initializeSSLPinning: jest.fn().mockResolvedValue(undefined),
    secureRequest: jest.fn().mockResolvedValue({ data: {} }),
    loadCertificates: jest.fn().mockResolvedValue(undefined),
    certificates: [],
  })),
}));

// Mock HTTP request service
jest.mock('@/services/http-request', () => ({
  get: jest.fn().mockResolvedValue({ data: {} }),
  post: jest.fn().mockResolvedValue({ data: {} }),
  put: jest.fn().mockResolvedValue({ data: {} }),
  delete: jest.fn().mockResolvedValue({ data: {} }),
}));

// Suppress console.log/error during tests
const originalConsoleLog = console.log;
const originalConsoleError = console.error;

beforeAll(() => {
  console.log = jest.fn();
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('An update to') ||
        args[0].includes('Warning: An update to') ||
        args[0].includes('SSL Pinning') ||
        args[0].includes('API Request Error'))
    ) {
      return;
    }
    return originalConsoleError.call(console, ...args);
  };
});

afterAll(() => {
  console.log = originalConsoleLog;
  console.error = originalConsoleError;
});

jest.mock('expo-notifications', () => ({
  __esModule: true,
  AndroidImportance: {
    MAX: 4,
    HIGH: 3,
    DEFAULT: 2,
    LOW: 1,
    MIN: 0,
    NONE: -1000,
    UNSPECIFIED: -1000,
  },
  getPermissionsAsync: jest.fn(),
  requestPermissionsAsync: jest.fn(),
  setNotificationChannelAsync: jest.fn(),
  setNotificationHandler: jest.fn(),
  scheduleNotificationAsync: jest.fn(),
  AndroidNotificationVisibility: { SECRET: -1, PRIVATE: 0, PUBLIC: 1 },
  // Add any other exports you use
}));

jest.mock('expo-constants', () => ({
  __esModule: true,
  default: {
    expoConfig: {
      extra: {
        appLinkHost: 'ibank.com',
        appScheme: 'com.ibank.app',
      },
    },
    appOwnership: 'expo',
    executionEnvironment: 'standalone',
  },
}));
