// Constants
import { ERROR_MESSAGES } from '@/constants';

export const getErrorMessageFromApi = (error: unknown): string => {
  let message = '';

  // Check for API response with error message first (highest priority)
  if (typeof error === 'object' && error !== null) {
    // Check if it's an HTTP response error with data
    if ('response' in error) {
      const errResponse = (error as any).response;

      if (errResponse?.data?.message) {
        // Return specific API error message
        return errResponse.data.message;
      }

      if (errResponse?.data?.error) {
        return errResponse.data.error;
      }

      if (errResponse) {
        // If we have status but no specific message, provide more context
        const statusText = errResponse.statusText || 'Unknown Error';
        return `HTTP ${errResponse.status}: ${statusText}`;
      }
    }

    // Check for direct error message in response data
    if ('data' in error && (error as any).data?.message) {
      return (error as any).data.message;
    }
  }

  // Check for message property only if no response data found
  if (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as any).message === 'string'
  ) {
    const errorMessage = (error as any).message;

    // Extract API error message from SSL wrapper if present
    const sslErrorPattern = /SSL Request Error: HTTP Error: \d+ (.+)/;
    const sslMatch = errorMessage.match(sslErrorPattern);
    if (sslMatch) {
      return sslMatch[1]; // Return the actual HTTP error message
    }

    // Check for other wrapped SSL messages but try to extract meaningful content
    if (errorMessage.toLowerCase().includes('ssl request error:')) {
      const sslWrappedPattern = /SSL Request Error: (.+)/;
      const wrappedMatch = errorMessage.match(sslWrappedPattern);
      if (wrappedMatch) {
        const innerMessage = wrappedMatch[1];
        // If the inner message is not SSL-related, use it
        if (
          !innerMessage.toLowerCase().includes('ssl') &&
          !innerMessage.toLowerCase().includes('certificate') &&
          !innerMessage.toLowerCase().includes('pinning')
        ) {
          return innerMessage;
        }
      }
    }

    // Only use Error message if it's not SSL-related
    if (
      !errorMessage.toLowerCase().includes('ssl') &&
      !errorMessage.toLowerCase().includes('certificate') &&
      !errorMessage.toLowerCase().includes('pinning')
    ) {
      message = errorMessage;
    }
  }

  // Fallback to Error instance message only if not SSL-related and no message set
  if (!message && error instanceof Error) {
    const errorMessage = error.message;

    // Extract API error message from SSL wrapper if present
    const sslErrorPattern = /SSL Request Error: HTTP Error: \d+ (.+)/;
    const sslMatch = errorMessage.match(sslErrorPattern);
    if (sslMatch) {
      return sslMatch[1]; // Return the actual HTTP error message
    }

    // Check for other wrapped SSL messages
    if (errorMessage.toLowerCase().includes('ssl request error:')) {
      const sslWrappedPattern = /SSL Request Error: (.+)/;
      const wrappedMatch = errorMessage.match(sslWrappedPattern);
      if (wrappedMatch) {
        const innerMessage = wrappedMatch[1];
        // If the inner message is not SSL-related, use it
        if (
          !innerMessage.toLowerCase().includes('ssl') &&
          !innerMessage.toLowerCase().includes('certificate') &&
          !innerMessage.toLowerCase().includes('pinning')
        ) {
          return innerMessage;
        }
      }
    }

    if (
      !errorMessage.toLowerCase().includes('ssl') &&
      !errorMessage.toLowerCase().includes('certificate') &&
      !errorMessage.toLowerCase().includes('pinning')
    ) {
      message = errorMessage;
    }
  }

  // Default fallback
  if (!message) {
    message = ERROR_MESSAGES.REQUEST;
  }

  return message;
};

export const cleanFirebaseError = (rawMessage: string): string => {
  const match = rawMessage.match(/\] (.*)/);
  return match ? match[1] : rawMessage;
};
