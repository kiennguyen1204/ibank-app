import { Platform } from 'react-native';
import { getKeyboardVerticalOffset } from '..'; // Update with your actual file path

jest.mock('react-native', () => ({
  Dimensions: {
    get: jest.fn().mockReturnValue({
      width: 375,
      height: 667,
      scale: 2,
      fontScale: 1,
    }),
  },
  Platform: {
    OS: 'ios',
    select: jest.fn(obj => obj.ios),
    Version: 0,
  },
}));

describe('getKeyboardVerticalOffset', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return iosValue when platform is iOS', () => {
    // Set platform to iOS
    Platform.OS = 'ios';

    const iosValue = 50;
    const androidValue = 20;
    const result = getKeyboardVerticalOffset(iosValue, androidValue);

    expect(result).toBe(iosValue);
  });

  it('should return androidValue when platform is Android', () => {
    // Set platform to Android
    Platform.OS = 'android';

    const iosValue = 50;
    const androidValue = 20;
    const result = getKeyboardVerticalOffset(iosValue, androidValue);

    expect(result).toBe(androidValue);
  });

  it('should handle zero values correctly', () => {
    Platform.OS = 'ios';
    expect(getKeyboardVerticalOffset(0, 100)).toBe(0);

    Platform.OS = 'android';
    expect(getKeyboardVerticalOffset(100, 0)).toBe(0);
  });

  it('should handle negative values correctly', () => {
    Platform.OS = 'ios';
    expect(getKeyboardVerticalOffset(-10, 100)).toBe(-10);

    Platform.OS = 'android';
    expect(getKeyboardVerticalOffset(100, -5)).toBe(-5);
  });

  it('should return correct values for different numeric inputs', () => {
    const testCases = [
      { ios: 10, android: 20, expectedIOS: 10, expectedAndroid: 20 },
      { ios: 100, android: 200, expectedIOS: 100, expectedAndroid: 200 },
      { ios: -30, android: -10, expectedIOS: -30, expectedAndroid: -10 },
    ];

    testCases.forEach(({ ios, android, expectedIOS, expectedAndroid }) => {
      Platform.OS = 'ios';
      expect(getKeyboardVerticalOffset(ios, android)).toBe(expectedIOS);

      Platform.OS = 'android';
      expect(getKeyboardVerticalOffset(ios, android)).toBe(expectedAndroid);
    });
  });
});
