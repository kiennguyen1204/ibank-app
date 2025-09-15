// Unmock the http-request service for unit testing
jest.unmock('@/services/http-request');

import Constants from 'expo-constants';
import * as httpRequest from '../http-request';
import { getErrorMessageFromApi } from '@/utils';

// Mock the dependencies
jest.mock('expo-constants');
jest.mock('../sslPinning', () => ({
  __esModule: true,
  default: {
    isInitialized: jest.fn(),
    initializeSSLPinning: jest.fn(),
    secureRequest: jest.fn(),
  },
}));
jest.mock('@/utils');

const mockConstants = Constants as jest.Mocked<typeof Constants>;
const mockGetErrorMessageFromApi =
  getErrorMessageFromApi as jest.MockedFunction<typeof getErrorMessageFromApi>;

// Import after mocking to get the mocked version
import sslPinningService from '../sslPinning';
const mockSslPinningService = sslPinningService as jest.Mocked<
  typeof sslPinningService
>;

describe('HTTP Request Service', () => {
  const mockBaseUrl = 'https://api.example.com';
  const mockEndpoint = '/test-endpoint';
  const mockUrl = `${mockBaseUrl}${mockEndpoint}`;
  const mockResponseData = { message: 'success', data: { id: 1 } };

  beforeEach(() => {
    jest.clearAllMocks();

    // Mock Constants
    mockConstants.expoConfig = {
      extra: {
        apiUrl: mockBaseUrl,
      },
    } as any;

    // Mock SSL Pinning Service
    mockSslPinningService.isInitialized.mockReturnValue(true);
    mockSslPinningService.secureRequest.mockResolvedValue({
      data: mockResponseData,
      status: 200,
    });

    // Mock error message utility
    mockGetErrorMessageFromApi.mockReturnValue('Request failed');

    // Mock console.error
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('get', () => {
    it('should make a successful GET request', async () => {
      const result = await httpRequest.get(mockEndpoint);

      expect(result).toEqual(mockResponseData);
      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          body: undefined,
        },
      );
    });

    it('should make GET request with custom headers', async () => {
      const customHeaders = { Authorization: 'Bearer token123' };

      await httpRequest.get(mockEndpoint, { headers: customHeaders });

      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'GET',
          headers: {
            Authorization: 'Bearer token123',
          },
          body: undefined,
        },
      );
    });

    it('should initialize SSL pinning if not initialized', async () => {
      mockSslPinningService.isInitialized.mockReturnValue(false);
      mockSslPinningService.initializeSSLPinning.mockImplementation(() => {});

      await httpRequest.get(mockEndpoint);

      expect(mockSslPinningService.initializeSSLPinning).toHaveBeenCalled();
    });

    it('should use environment variable if expo config is not available', async () => {
      mockConstants.expoConfig = null as any;
      process.env.EXPO_PUBLIC_API_URL = mockBaseUrl;

      await httpRequest.get(mockEndpoint);

      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        expect.any(Object),
      );
    });

    it('should throw error when request fails with bad status', async () => {
      mockSslPinningService.secureRequest.mockResolvedValue({
        data: mockResponseData,
        status: 400,
      });

      await expect(httpRequest.get(mockEndpoint)).rejects.toThrow();
    });

    it('should handle SSL pinning service errors', async () => {
      const sslError = new Error('SSL Pinning failed');
      mockSslPinningService.secureRequest.mockRejectedValue(sslError);
      mockGetErrorMessageFromApi.mockReturnValue('SSL connection failed');

      await expect(httpRequest.get(mockEndpoint)).rejects.toThrow(
        'SSL connection failed',
      );
      expect(console.error).toHaveBeenCalledWith(
        'API Request Error:',
        sslError,
      );
    });
  });

  describe('post', () => {
    const mockBody = { name: 'test', email: 'test@example.com' };

    it('should make a successful POST request', async () => {
      const result = await httpRequest.post(mockEndpoint, mockBody);

      expect(result).toEqual(mockResponseData);
      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockBody),
        },
      );
    });

    it('should make POST request with custom config', async () => {
      const customConfig = {
        headers: { Authorization: 'Bearer token123' },
        timeout: 5000,
      };

      await httpRequest.post(mockEndpoint, mockBody, customConfig);

      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'POST',
          headers: {
            Authorization: 'Bearer token123',
          },
          body: JSON.stringify(mockBody),
          timeout: 5000,
        },
      );
    });

    it('should handle errors properly', async () => {
      const error = new Error('Network error');
      mockSslPinningService.secureRequest.mockRejectedValue(error);
      mockGetErrorMessageFromApi.mockReturnValue('Network connection failed');

      await expect(httpRequest.post(mockEndpoint, mockBody)).rejects.toThrow(
        'Network connection failed',
      );
      expect(console.error).toHaveBeenCalledWith('API Request Error:', error);
    });
  });

  describe('patch', () => {
    const mockBody = { name: 'updated name' };

    it('should make a successful PATCH request', async () => {
      const result = await httpRequest.patch(mockEndpoint, mockBody);

      expect(result).toEqual(mockResponseData);
      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockBody),
        },
      );
    });
  });

  describe('put', () => {
    const mockBody = { name: 'completely updated', email: 'new@example.com' };

    it('should make a successful PUT request', async () => {
      const result = await httpRequest.put(mockEndpoint, mockBody);

      expect(result).toEqual(mockResponseData);
      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(mockBody),
        },
      );
    });
  });

  describe('del', () => {
    it('should make a successful DELETE request', async () => {
      const result = await httpRequest.del(mockEndpoint);

      expect(result).toEqual(mockResponseData);
      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
          },
          body: undefined,
        },
      );
    });

    it('should make DELETE request with custom headers', async () => {
      const customHeaders = { Authorization: 'Bearer token123' };

      await httpRequest.del(mockEndpoint, { headers: customHeaders });

      expect(mockSslPinningService.secureRequest).toHaveBeenCalledWith(
        mockUrl,
        {
          method: 'DELETE',
          headers: {
            Authorization: 'Bearer token123',
          },
          body: undefined,
        },
      );
    });
  });

  describe('error handling', () => {
    it('should handle different status codes appropriately', async () => {
      const testCases = [
        { status: 100, shouldThrow: true },
        { status: 199, shouldThrow: true },
        { status: 200, shouldThrow: false },
        { status: 201, shouldThrow: false },
        { status: 299, shouldThrow: false },
        { status: 300, shouldThrow: true },
        { status: 400, shouldThrow: true },
        { status: 404, shouldThrow: true },
        { status: 500, shouldThrow: true },
      ];

      for (const testCase of testCases) {
        mockSslPinningService.secureRequest.mockResolvedValue({
          data: mockResponseData,
          status: testCase.status,
        });

        if (testCase.shouldThrow) {
          await expect(httpRequest.get(mockEndpoint)).rejects.toThrow();
        } else {
          const result = await httpRequest.get(mockEndpoint);
          expect(result).toEqual(mockResponseData);
        }
      }
    });

    it('should preserve original error information in console', async () => {
      const originalError = new Error('Original SSL error');
      mockSslPinningService.secureRequest.mockRejectedValue(originalError);
      mockGetErrorMessageFromApi.mockReturnValue('Processed error message');

      await expect(httpRequest.get(mockEndpoint)).rejects.toThrow(
        'Processed error message',
      );

      expect(console.error).toHaveBeenCalledWith(
        'API Request Error:',
        originalError,
      );
    });
  });
});
