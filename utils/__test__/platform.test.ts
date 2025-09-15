import { Platform } from 'react-native';
import { isIOS, PLATFORM_TYPE } from '../platform';

// Mock Platform.OS
jest.mock('react-native', () => ({
  Platform: {
    OS: 'ios', // Default to iOS for testing
  },
}));

const mockPlatform = Platform as { OS: string };

describe('platform utility', () => {
  beforeEach(() => {
    // Reset to iOS as default
    mockPlatform.OS = 'ios';
  });

  describe('PLATFORM_TYPE enum', () => {
    it('should have correct iOS value', () => {
      expect(PLATFORM_TYPE.IOS).toBe('ios');
    });

    it('should have correct Android value', () => {
      expect(PLATFORM_TYPE.ANDROID).toBe('android');
    });
  });

  describe('isIOS function', () => {
    it('should return true when platform is iOS', () => {
      mockPlatform.OS = 'ios';
      expect(isIOS()).toBe(true);
    });

    it('should return false when platform is Android', () => {
      mockPlatform.OS = 'android';
      expect(isIOS()).toBe(false);
    });

    it('should return false when platform is web', () => {
      mockPlatform.OS = 'web';
      expect(isIOS()).toBe(false);
    });

    it('should return false when platform is windows', () => {
      mockPlatform.OS = 'windows';
      expect(isIOS()).toBe(false);
    });

    it('should return false when platform is macos', () => {
      mockPlatform.OS = 'macos';
      expect(isIOS()).toBe(false);
    });

    it('should handle case sensitivity correctly', () => {
      mockPlatform.OS = 'iOS'; // Different case
      expect(isIOS()).toBe(false);
    });

    it('should handle empty string', () => {
      mockPlatform.OS = '';
      expect(isIOS()).toBe(false);
    });

    it('should handle undefined platform', () => {
      mockPlatform.OS = undefined as any;
      expect(isIOS()).toBe(false);
    });

    it('should handle null platform', () => {
      mockPlatform.OS = null as any;
      expect(isIOS()).toBe(false);
    });
  });

  describe('platform comparison with enum', () => {
    it('should correctly compare with PLATFORM_TYPE.IOS', () => {
      mockPlatform.OS = PLATFORM_TYPE.IOS;
      expect(isIOS()).toBe(true);
    });

    it('should correctly compare with PLATFORM_TYPE.ANDROID', () => {
      mockPlatform.OS = PLATFORM_TYPE.ANDROID;
      expect(isIOS()).toBe(false);
    });
  });
});
