import {
  createAppLink,
  AppLinks,
  isAppLink,
  parseAppLinkUrl,
} from '../appLinks';

// Mock Constants
jest.mock('expo-constants', () => ({
  expoConfig: {
    extra: {
      appLinkHost: 'ibank.com',
      appScheme: 'com.ibank.app',
    },
  },
}));

describe('App Links Utility', () => {
  describe('createAppLink', () => {
    it('should create universal links by default', () => {
      const link = createAppLink('transfer');
      expect(link).toBe('https://ibank.com/transfer');
    });

    it('should create custom scheme links when specified', () => {
      const link = createAppLink('transfer', { useCustomScheme: true });
      expect(link).toBe('com.ibank.app://transfer');
    });

    it('should handle parameters in universal links', () => {
      const link = createAppLink('transfer', {
        params: { amount: '100', recipientId: '123' },
      });
      expect(link).toBe(
        'https://ibank.com/transfer?amount=100&recipientId=123',
      );
    });

    it('should handle parameters in custom scheme links', () => {
      const link = createAppLink('transfer', {
        useCustomScheme: true,
        params: { amount: '100', recipientId: '123' },
      });
      expect(link).toBe('com.ibank.app://transfer?amount=100&recipientId=123');
    });

    it('should clean paths with leading slashes', () => {
      const link = createAppLink('/transfer');
      expect(link).toBe('https://ibank.com/transfer');
    });

    it('should handle numeric parameters', () => {
      const link = createAppLink('transfer', {
        params: { amount: 100, recipientId: 123 },
      });
      expect(link).toBe(
        'https://ibank.com/transfer?amount=100&recipientId=123',
      );
    });
  });

  describe('AppLinks predefined generators', () => {
    it('should generate login link', () => {
      const link = AppLinks.login();
      expect(link).toBe('https://ibank.com/login');
    });

    it('should generate transfer link with parameters', () => {
      const link = AppLinks.transferTo('user123', 500);
      expect(link).toBe(
        'https://ibank.com/transfer?recipientId=user123&amount=500',
      );
    });

    it('should generate reset password link with token', () => {
      const link = AppLinks.resetPassword('abc123');
      expect(link).toBe('https://ibank.com/reset-password?token=abc123');
    });

    it('should generate transaction report with filters', () => {
      const link = AppLinks.transactionReportFiltered({
        startDate: '2024-01-01',
        endDate: '2024-01-31',
        type: 'transfer',
      });
      expect(link).toBe(
        'https://ibank.com/transaction-report?startDate=2024-01-01&endDate=2024-01-31&type=transfer',
      );
    });

    it('should respect useCustomScheme option', () => {
      const link = AppLinks.home({ useCustomScheme: true });
      expect(link).toBe('com.ibank.app://home');
    });
  });

  describe('isAppLink', () => {
    it('should identify universal links as app links', () => {
      expect(isAppLink('https://ibank.com/transfer')).toBe(true);
      expect(isAppLink('https://www.ibank.com/login')).toBe(true);
    });

    it('should identify custom scheme links as app links', () => {
      expect(isAppLink('com.ibank.app://home')).toBe(true);
      expect(isAppLink('com.ibank.app://transfer?amount=100')).toBe(true);
    });

    it('should reject non-app links', () => {
      expect(isAppLink('https://google.com')).toBe(false);
      expect(isAppLink('https://example.com/test')).toBe(false);
      expect(isAppLink('mailto:test@example.com')).toBe(false);
      expect(isAppLink('tel:+1234567890')).toBe(false);
    });

    it('should handle invalid URLs gracefully', () => {
      expect(isAppLink('')).toBe(false);
      expect(isAppLink('invalid-url')).toBe(false);
      expect(isAppLink('://invalid')).toBe(false);
    });
  });

  describe('parseAppLinkUrl', () => {
    it('should parse universal links correctly', () => {
      const result = parseAppLinkUrl(
        'https://ibank.com/transfer?amount=100&recipientId=123',
      );
      expect(result).toEqual({
        path: 'transfer',
        params: {
          amount: '100',
          recipientId: '123',
        },
      });
    });

    it('should parse custom scheme links correctly', () => {
      const result = parseAppLinkUrl('com.ibank.app://transfer?amount=500');
      expect(result).toEqual({
        path: 'transfer',
        params: {
          amount: '500',
        },
      });
    });

    it('should handle links without parameters', () => {
      const result = parseAppLinkUrl('https://ibank.com/login');
      expect(result).toEqual({
        path: 'login',
        params: {},
      });
    });

    it('should handle root paths', () => {
      const result = parseAppLinkUrl('https://ibank.com/');
      expect(result).toEqual({
        path: '',
        params: {},
      });
    });

    it('should return null for non-app links', () => {
      const result = parseAppLinkUrl('https://google.com/search');
      expect(result).toBeNull();
    });

    it('should return null for invalid URLs', () => {
      const result = parseAppLinkUrl('invalid-url');
      expect(result).toBeNull();
    });
  });

  describe('edge cases', () => {
    it('should handle empty parameters object', () => {
      const link = createAppLink('transfer', { params: {} });
      expect(link).toBe('https://ibank.com/transfer');
    });

    it('should handle mixed parameter types', () => {
      const link = createAppLink('transfer', {
        params: {
          amount: 100,
          currency: 'USD',
          isUrgent: 'true',
        },
      });
      expect(link).toContain('https://ibank.com/transfer?');
      expect(link).toContain('amount=100');
      expect(link).toContain('currency=USD');
      expect(link).toContain('isUrgent=true');
    });

    it('should handle special characters in parameters', () => {
      const link = createAppLink('search', {
        params: {
          query: 'test & demo',
          category: 'food/drinks',
        },
      });
      expect(link).toContain('query=test+%26+demo');
      expect(link).toContain('category=food%2Fdrinks');
    });
  });
});
