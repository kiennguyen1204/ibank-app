import { getErrorMessageFromApi, cleanFirebaseError } from '..';
import { ERROR_MESSAGES } from '@/constants';

// Mock the constants
jest.mock('@/constants', () => ({
  ERROR_MESSAGES: {
    REQUEST: 'An unexpected error occurred',
  },
}));

describe('Error Utilities', () => {
  describe('getErrorMessageFromApi', () => {
    it('should return error message from Error instance', () => {
      const error = new Error('Custom error message');
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Custom error message');
    });

    it('should extract API error message from SSL wrapper', () => {
      const error = new Error(
        'SSL Request Error: HTTP Error: 401 Unauthorized',
      );
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Unauthorized');
    });

    it('should extract inner message from SSL wrapper if not SSL-related', () => {
      const error = new Error(
        'SSL Request Error: Invalid credentials provided',
      );
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Invalid credentials provided');
    });

    it('should prioritize response data over SSL wrapper', () => {
      const mockResponse = {
        status: 401,
        statusText: 'Unauthorized',
        data: { message: 'Invalid email or password' },
      } as any;

      const error = new Error(
        'SSL Request Error: HTTP Error: 401 Unauthorized',
      );
      (error as any).response = mockResponse;

      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Invalid email or password');
    });

    it('should return HTTP error message from response object', () => {
      const mockResponse = {
        status: 404,
        statusText: 'Not Found',
      } as Response;

      const error = { response: mockResponse };
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('HTTP 404: Not Found');
    });

    it('should prioritize response error over Error message', () => {
      const mockResponse = {
        status: 500,
        statusText: 'Internal Server Error',
      } as Response;

      const error = new Error('Original error message');
      (error as any).response = mockResponse;

      const result = getErrorMessageFromApi(error);
      expect(result).toBe('HTTP 500: Internal Server Error');
    });

    it('should return default error message for null input', () => {
      const result = getErrorMessageFromApi(null);
      expect(result).toBe(ERROR_MESSAGES.REQUEST);
    });

    it('should return default error message for undefined input', () => {
      const result = getErrorMessageFromApi(undefined);
      expect(result).toBe(ERROR_MESSAGES.REQUEST);
    });

    it('should return default error message for empty string', () => {
      const result = getErrorMessageFromApi('');
      expect(result).toBe(ERROR_MESSAGES.REQUEST);
    });

    it('should return default error message for non-error object', () => {
      const result = getErrorMessageFromApi({ some: 'property' });
      expect(result).toBe(ERROR_MESSAGES.REQUEST);
    });

    it('should handle response object without statusText', () => {
      const mockResponse = {
        status: 400,
        statusText: '',
      } as Response;

      const error = { response: mockResponse };
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('HTTP 400: Unknown Error');
    });

    it('should handle response object with only response property', () => {
      const mockResponse = {
        status: 403,
        statusText: 'Forbidden',
      } as Response;

      const error = { response: mockResponse, otherProp: 'value' };
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('HTTP 403: Forbidden');
    });

    it('should return error from response.data.error', () => {
      const mockResponse = {
        status: 400,
        statusText: 'Bad Request',
        data: { error: 'Validation failed' },
      } as any;

      const error = { response: mockResponse };
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Validation failed');
    });

    it('should return error from direct data.message', () => {
      const error = { data: { message: 'Direct data message' } };
      const result = getErrorMessageFromApi(error);
      expect(result).toBe('Direct data message');
    });
  });

  describe('cleanFirebaseError', () => {
    it('should extract message after bracket from Firebase error', () => {
      const firebaseError =
        'FirebaseError: [auth/user-not-found] User not found';
      const result = cleanFirebaseError(firebaseError);
      expect(result).toBe('User not found');
    });

    it('should return original message if no bracket pattern found', () => {
      const regularError = 'Network error occurred';
      const result = cleanFirebaseError(regularError);
      expect(result).toBe('Network error occurred');
    });

    it('should handle empty string', () => {
      const result = cleanFirebaseError('');
      expect(result).toBe('');
    });

    it('should handle message with bracket at the end', () => {
      const bracketAtEnd = 'Some error [auth/code]';
      const result = cleanFirebaseError(bracketAtEnd);
      expect(result).toBe('Some error [auth/code]');
    });

    it('should handle message with bracket in the middle', () => {
      const bracketInMiddle = 'Error: [auth/error] occurred while processing';
      const result = cleanFirebaseError(bracketInMiddle);
      expect(result).toBe('occurred while processing');
    });
  });
});
