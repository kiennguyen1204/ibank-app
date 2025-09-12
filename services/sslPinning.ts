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

      if (!response.ok) {
        throw new Error(
          `HTTP Error: ${response.status} ${response.statusText}`,
        );
      }

      const data = await response.json();

      return {
        data: data as T,
        status: response.status,
      };
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`SSL Request Error: ${error.message}`);
      }
      throw error;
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
