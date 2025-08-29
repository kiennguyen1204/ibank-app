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
