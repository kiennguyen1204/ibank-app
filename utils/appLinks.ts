import Constants from 'expo-constants';

/**
 * App Link Generator Utility
 * Helper functions to create deep links for the iBank app
 */

// Get app configuration
const APP_LINK_HOST = Constants.expoConfig?.extra?.appLinkHost || 'ibank.com';
const APP_SCHEME = Constants.expoConfig?.extra?.appScheme || 'com.ibank.app';

export interface AppLinkOptions {
  params?: Record<string, string | number>;
  useCustomScheme?: boolean;
}

/**
 * Generate app link URL
 * @param path - The path to link to (e.g., 'transfer', 'login')
 * @param options - Additional options for the link
 * @returns Generated app link URL
 */
export const createAppLink = (
  path: string,
  options: AppLinkOptions = {},
): string => {
  const { params, useCustomScheme = false } = options;

  // Clean the path
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  if (useCustomScheme) {
    // Generate custom scheme URL: com.ibank.app://transfer
    let url = `${APP_SCHEME}://${cleanPath}`;

    if (params && Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(
        Object.entries(params).reduce(
          (acc, [key, value]) => {
            acc[key] = String(value);
            return acc;
          },
          {} as Record<string, string>,
        ),
      ).toString();
      url += `?${queryString}`;
    }

    return url;
  } else {
    // Generate universal link: https://ibank.com/transfer
    let url = `https://${APP_LINK_HOST}/${cleanPath}`;

    if (params && Object.keys(params).length > 0) {
      const queryString = new URLSearchParams(
        Object.entries(params).reduce(
          (acc, [key, value]) => {
            acc[key] = String(value);
            return acc;
          },
          {} as Record<string, string>,
        ),
      ).toString();
      url += `?${queryString}`;
    }

    return url;
  }
};

/**
 * Pre-defined app link generators for common routes
 */
export const AppLinks = {
  // Authentication links
  login: (options?: AppLinkOptions) => createAppLink('login', options),
  register: (options?: AppLinkOptions) => createAppLink('register', options),
  forgotPassword: (options?: AppLinkOptions) =>
    createAppLink('forgot-password', options),
  resetPassword: (token?: string, options?: AppLinkOptions) =>
    createAppLink('reset-password', {
      ...options,
      params: { ...options?.params, ...(token && { token }) },
    }),

  // Main app links
  home: (options?: AppLinkOptions) => createAppLink('home', options),
  transfer: (options?: AppLinkOptions) => createAppLink('transfer', options),
  cards: (options?: AppLinkOptions) => createAppLink('cards', options),
  settings: (options?: AppLinkOptions) => createAppLink('settings', options),
  transactionReport: (options?: AppLinkOptions) =>
    createAppLink('transaction-report', options),

  // Transfer with specific details
  transferTo: (
    recipientId: string,
    amount?: number,
    options?: AppLinkOptions,
  ) =>
    createAppLink('transfer', {
      ...options,
      params: {
        ...options?.params,
        recipientId,
        ...(amount && { amount: amount.toString() }),
      },
    }),

  // Transaction report with filters
  transactionReportFiltered: (
    filters?: {
      startDate?: string;
      endDate?: string;
      type?: string;
    },
    options?: AppLinkOptions,
  ) =>
    createAppLink('transaction-report', {
      ...options,
      params: {
        ...options?.params,
        ...filters,
      },
    }),
};

/**
 * Validate if a URL is an app link
 * @param url - URL to validate
 * @returns boolean indicating if it's a valid app link
 */
export const isAppLink = (url: string): boolean => {
  if (!url) return false;

  try {
    const urlObj = new URL(url);

    // Check if it's a universal link
    if (
      urlObj.protocol === 'https:' &&
      (urlObj.hostname === APP_LINK_HOST ||
        urlObj.hostname === `www.${APP_LINK_HOST}`)
    ) {
      return true;
    }

    // Check if it's a custom scheme link
    if (url.startsWith(`${APP_SCHEME}://`)) {
      return true;
    }

    return false;
  } catch {
    return false;
  }
};

/**
 * Extract path and params from app link
 * @param url - App link URL
 * @returns Object containing path and params, or null if invalid
 */
export const parseAppLinkUrl = (
  url: string,
): { path: string; params: Record<string, string> } | null => {
  if (!isAppLink(url)) return null;

  try {
    if (url.startsWith(`${APP_SCHEME}://`)) {
      // Parse custom scheme URL
      const urlWithoutScheme = url.replace(`${APP_SCHEME}://`, '');
      const [path, queryString] = urlWithoutScheme.split('?');
      const params = queryString
        ? Object.fromEntries(new URLSearchParams(queryString))
        : {};

      return { path: path || '', params };
    } else {
      // Parse universal link
      const urlObj = new URL(url);
      const path = urlObj.pathname.startsWith('/')
        ? urlObj.pathname.slice(1)
        : urlObj.pathname;
      const params = Object.fromEntries(urlObj.searchParams);

      return { path, params };
    }
  } catch (error) {
    console.error('Error parsing app link URL:', error);
    return null;
  }
};

export default {
  createAppLink,
  AppLinks,
  isAppLink,
  parseAppLinkUrl,
};
