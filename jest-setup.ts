// Jest setup file
import '@testing-library/jest-native/extend-expect';

jest.mock('expo-modules-core', () => ({
  // Mock any specific methods you use from expo-modules-core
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
