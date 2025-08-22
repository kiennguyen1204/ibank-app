// Jest setup file
import '@testing-library/jest-native/extend-expect';

// Mock console methods to reduce noise during tests
global.console = {
  ...console,
  // Uncomment below if you want to suppress console logs during tests
  // log: jest.fn(),
  // debug: jest.fn(),
  // info: jest.fn(),
  // warn: jest.fn(),
  // error: jest.fn(),
};

// Mock react-native modules that might not be available in test environment
jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
