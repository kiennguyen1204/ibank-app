import {
  generateCardNumber,
  formatCardNumber,
  formatVNPhoneDisplay,
  maskPhoneNumber,
  toE164FromVN,
} from '..'; // Update with your actual file path

describe('Card Number Utilities', () => {
  describe('generateCardNumber', () => {
    it('should generate a 16-digit card number', () => {
      const result = generateCardNumber();
      expect(result).toHaveLength(16);
      expect(result).toMatch(/^\d{16}$/);
    });

    it('should generate different numbers on multiple calls', () => {
      const results = Array.from({ length: 5 }, () => generateCardNumber());
      const uniqueResults = new Set(results);
      expect(uniqueResults.size).toBeGreaterThan(1); // Very high chance they're different
    });
  });

  describe('formatCardNumber', () => {
    it('should format a valid 16-digit card number correctly', () => {
      const input = '1234567890123456';
      const result = formatCardNumber(input);
      expect(result).toBe('1234 **** **** 3456');
    });

    it('should handle non-digit characters by removing them', () => {
      const input = '1234-5678-9012-3456';
      const result = formatCardNumber(input);
      expect(result).toBe('1234 **** **** 3456');
    });

    it('should return raw digits for non-16-digit inputs', () => {
      const shortInput = '1234567890';
      const longInput = '12345678901234567890';

      expect(formatCardNumber(shortInput)).toBe('1234567890');
      expect(formatCardNumber(longInput)).toBe('12345678901234567890');
    });

    it('should handle empty string', () => {
      expect(formatCardNumber('')).toBe('');
    });
  });
});

describe('Phone Number Utilities', () => {
  describe('formatVNPhoneDisplay', () => {
    it('should format raw Vietnamese phone numbers correctly', () => {
      const testCases = [
        { input: '0912345678', expected: '(+84) 0912345678' },
        { input: '912345678', expected: '(+84) 912345678' },
        { input: '84123456789', expected: '(+84) 8412345678' },
      ];

      testCases.forEach(({ input, expected }) => {
        expect(formatVNPhoneDisplay(input)).toBe(expected);
      });
    });

    it('should handle numbers with non-digit characters', () => {
      expect(formatVNPhoneDisplay('09-123-456-78')).toBe('(+84) 0912345678');
      expect(formatVNPhoneDisplay('091 234 5678')).toBe('(+84) 0912345678');
    });

    it('should truncate numbers longer than 10 digits', () => {
      expect(formatVNPhoneDisplay('091234567890123')).toBe('(+84) 0912345678');
    });
  });

  describe('maskPhoneNumber', () => {
    it('should mask phone numbers with Vietnamese prefix correctly', () => {
      const testCases = [
        { input: '(+84) 912345678', expected: '(+84) 912345xxx' },
      ];

      testCases.forEach(({ input, expected }) => {
        expect(maskPhoneNumber(input)).toBe(expected);
      });
    });

    it('should handle numbers without Vietnamese prefix', () => {
      expect(maskPhoneNumber('0912345678')).toBe(' 0912345xxx');
    });

    it('should handle short numbers gracefully', () => {
      expect(maskPhoneNumber('(+84) 12')).toBe('(+84) 12');
      expect(maskPhoneNumber('12')).toBe(' 12');
      expect(maskPhoneNumber('')).toBe('');
    });

    it('should handle null/undefined input', () => {
      expect(maskPhoneNumber('')).toBe('');
      // @ts-ignore - testing invalid input
      expect(maskPhoneNumber(null)).toBe('');
      // @ts-ignore - testing invalid input
      expect(maskPhoneNumber(undefined)).toBe('');
    });
  });

  describe('toE164FromVN', () => {
    it('should convert various Vietnamese phone formats to E.164', () => {
      const testCases = [
        { input: '0912345678', expected: '+84 912 345 678' },
        { input: '84123456789', expected: '+84 123 456 789' },
        { input: '840123456789', expected: '+84 123 456 789' },
        { input: '123456789', expected: '+84 123 456 789' },
        { input: '0123456789', expected: '+84 123 456 789' },
      ];

      testCases.forEach(({ input, expected }) => {
        expect(toE164FromVN(input)).toBe(expected);
      });
    });

    it('should handle numbers with formatting', () => {
      expect(toE164FromVN('09-123-456-78')).toBe('+84 912 345 678');
      expect(toE164FromVN('(+84) 912345678')).toBe('+84 912 345 678');
      expect(toE164FromVN('84 91 234 5678')).toBe('+84 912 345 678');
    });

    it('should handle incomplete numbers', () => {
      expect(toE164FromVN('09123')).toBe('+84 9123');
      expect(toE164FromVN('84')).toBe('+84 ');
      expect(toE164FromVN('0')).toBe('+84 ');
    });

    it('should handle empty input', () => {
      expect(toE164FromVN('')).toBe('+84 ');
    });
  });
});
