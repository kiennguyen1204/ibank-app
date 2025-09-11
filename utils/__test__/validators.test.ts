import { validateCardNumber } from '..';

describe('validateCardNumber', () => {
  it('should remove non-digit characters from input', () => {
    const testCases = [
      { input: '1234-5678-9012-3456', expected: '1234567890123456' },
      { input: '1234 5678 9012 3456', expected: '1234567890123456' },
      { input: '1234abc5678def9012ghi3456', expected: '1234567890123456' },
      { input: '12!@34#$56%^78&*90-12=34+56', expected: '1234567890123456' },
    ];

    testCases.forEach(({ input, expected }) => {
      expect(validateCardNumber(input)).toBe(expected);
    });
  });

  it('should truncate to 16 digits when input is longer', () => {
    const testCases = [
      { input: '12345678901234567890', expected: '1234567890123456' },
      { input: '12345678901234561234567890', expected: '1234567890123456' },
      { input: '1234-5678-9012-3456-7890', expected: '1234567890123456' },
    ];

    testCases.forEach(({ input, expected }) => {
      expect(validateCardNumber(input)).toBe(expected);
    });
  });

  it('should return empty string for input with no digits', () => {
    const testCases = [
      { input: 'abc-def-ghi-jkl', expected: '' },
      { input: '!@#$%^&*()_-+=', expected: '' },
      { input: '         ', expected: '' },
      { input: ' - - - ', expected: '' },
    ];

    testCases.forEach(({ input, expected }) => {
      expect(validateCardNumber(input)).toBe(expected);
    });
  });

  it('should handle empty string input', () => {
    expect(validateCardNumber('')).toBe('');
  });

  it('should handle input with exactly 16 digits', () => {
    const input = '1234567890123456';
    expect(validateCardNumber(input)).toBe('1234567890123456');
  });

  it('should handle input with less than 16 digits', () => {
    const testCases = [
      { input: '1234', expected: '1234' },
      { input: '12345678', expected: '12345678' },
      { input: '123456789012', expected: '123456789012' },
    ];

    testCases.forEach(({ input, expected }) => {
      expect(validateCardNumber(input)).toBe(expected);
    });
  });

  it('should handle mixed content with fewer than 16 digits', () => {
    const testCases = [
      { input: '12-34', expected: '1234' },
      { input: 'abc123def456', expected: '123456' },
      { input: '1a2b3c4d5e6f7g8h', expected: '12345678' },
    ];

    testCases.forEach(({ input, expected }) => {
      expect(validateCardNumber(input)).toBe(expected);
    });
  });
});
