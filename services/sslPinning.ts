/**
 * SSL Pinning Service for React Native
 * Uses native SSL pinning implementation (configured in MainApplication.kt)
 * No longer depends on react-native-ssl-pinning library
 */
import { PROCESS_ENV } from '../constants/env';

class SSLPinningService {
  private static instance: SSLPinningService;
  private certificates: string[] = [];

  private constructor() {}

  static getInstance(): SSLPinningService {
    if (!SSLPinningService.instance) {
      SSLPinningService.instance = new SSLPinningService();
    }
    return SSLPinningService.instance;
  }

  initializeSSLPinning(): void {
    const cert1 = PROCESS_ENV.EXPO_PUBLIC_SSL_CERT_1;
    const cert2 = PROCESS_ENV.EXPO_PUBLIC_SSL_CERT_2;
    this.certificates = [cert1, cert2].filter(Boolean);

    console.log('SSL Pinning initialized - using native implementation');
  }

  /**
   * Make a secure request with SSL pinning
   * Uses native fetch() which goes through OkHttp with SSL pinning
   */
  async secureRequest<T>(
    url: string,
    options?: RequestInit,
  ): Promise<{ data: T; status: number }> {
    try {
      if (this.certificates.length === 0) {
        throw new Error('SSL certificates not initialized');
      }

      // Use native fetch - SSL pinning is handled by OkHttp in MainApplication.kt
      const response = await fetch(url, {
        ...options,
      });

      // For HTTP errors, try to extract API error message from response body
      if (!response.ok) {
        return this.handleErrorResponse(response);
      }

      const data = await response.json();

      return {
        data: data as T,
        status: response.status,
      };
    } catch (error) {
      // Only wrap SSL-related errors, preserve API errors as-is
      if (error instanceof Error) {
        const errorMessage = error.message.toLowerCase();
        if (
          errorMessage.includes('ssl') ||
          errorMessage.includes('certificate') ||
          errorMessage.includes('pinning') ||
          errorMessage.includes('network request failed')
        ) {
          throw new Error(`SSL Request Error: ${error.message}`);
        }
      }
      // Re-throw original error to preserve API error messages
      throw error;
    }
  }

  /**
   * Create API error with response structure
   */
  private createApiError(
    message: string,
    response: Response,
    data?: any,
  ): Error {
    const apiError = new Error(message);
    (apiError as any).response = {
      status: response.status,
      statusText: response.statusText,
      data: data || { message },
    };
    return apiError;
  }

  /**
   * Clean quoted text
   */
  private cleanQuotedText(text: string): string {
    const trimmed = text.trim();
    if (
      (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'"))
    ) {
      return trimmed.slice(1, -1);
    }
    return trimmed;
  }

  /**
   * Handle error response by extracting API error message
   */
  private async handleErrorResponse(response: Response): Promise<never> {
    console.log(
      `🔍 Handling error response - Status: ${response.status}, StatusText: "${response.statusText}"`,
    );

    try {
      const errorText = await response.text();

      if (!errorText?.trim()) {
        const statusText = response.statusText || 'Bad Request';
        throw new Error(`HTTP Error: ${response.status} ${statusText}`);
      }

      // Try JSON parsing first
      try {
        const errorData = JSON.parse(errorText);

        if (errorData?.message) {
          throw this.createApiError(errorData.message, response, errorData);
        }

        if (errorData?.error) {
          throw this.createApiError(errorData.error, response, errorData);
        }

        const fallbackMessage = JSON.stringify(errorData);
        throw this.createApiError(fallbackMessage, response, errorData);
      } catch (jsonError) {
        const cleanedText = this.cleanQuotedText(errorText);
        throw this.createApiError(cleanedText, response);
      }
    } catch (error) {
      // If it's one of our custom API errors, re-throw it
      if (error instanceof Error && (error as any).response) {
        throw error;
      }

      // If it's our HTTP Error, re-throw it
      if (error instanceof Error && error.message.includes('HTTP Error:')) {
        throw error;
      }

      const statusText = response.statusText || 'Bad Request';
      throw new Error(`HTTP Error: ${response.status} ${statusText}`);
    }
  }

  /**
   * Check if SSL pinning is initialized
   */
  isInitialized(): boolean {
    return this.certificates.length > 0;
  }

  /**
   * Get the configured certificates
   */
  getCertificates(): string[] {
    return [...this.certificates];
  }
}

export default SSLPinningService.getInstance();
