import { useEffect, useCallback } from 'react';
import { Linking } from 'react-native';
import { useRouter } from 'expo-router';
import * as ExpoLinking from 'expo-linking';

// Constants
import { ROUTES } from '@/constants';

// Stores
import { useAuthStore } from '@/stores';

interface AppLinkParams {
  [key: string]: string | undefined;
}

interface AppLinkConfig {
  path: string;
  params?: AppLinkParams;
  requiresAuth?: boolean;
  fallbackRoute?: string;
}

/**
 * Custom hook to handle app links and deep links
 * Supports both custom scheme (com.ibank.app://) and universal links (https://ibank.com/)
 */
export const useAppLinking = () => {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  /**
   * Parse and validate app link URL
   * @param url - The incoming URL
   * @returns Parsed app link configuration or null if invalid
   */
  const parseAppLink = useCallback((url: string): AppLinkConfig | null => {
    if (!url) return null;

    try {
      const parsedUrl = ExpoLinking.parse(url);
      const { hostname, path, queryParams } = parsedUrl;

      if (hostname === 'ibank.com' || hostname === 'www.ibank.com') {
        return parseUniversalLink(path, queryParams);
      }

      if (parsedUrl.scheme === 'com.ibank.app') {
        return parseCustomSchemeLink(parsedUrl.hostname, queryParams);
      }

      console.warn('Unrecognized app link format:', url);
      return null;
    } catch (error) {
      console.error('Error parsing app link:', error);
      return null;
    }
  }, []);

  /**
   * Parse universal links (https://ibank.com/...)
   */
  const parseUniversalLink = (
    path: string | null,
    params: any,
  ): AppLinkConfig | null => {
    const cleanPath = path?.startsWith('/') ? path : `/${path || ''}`;

    switch (cleanPath) {
      case '/':
      case '/home':
        return { path: ROUTES.HOME, requiresAuth: true };

      case '/login':
        return { path: ROUTES.LOGIN, requiresAuth: false };

      case '/register':
        return { path: ROUTES.REGISTER, requiresAuth: false };

      case '/transfer':
        return { path: ROUTES.TRANSFER, requiresAuth: true };

      case '/cards':
        return { path: ROUTES.CARDS, requiresAuth: true };

      case '/settings':
        return { path: ROUTES.SETTING, requiresAuth: true };

      case '/forgot-password':
        return {
          path: ROUTES.FORGOT_PASSWORD,
          requiresAuth: false,
          params: params || {},
        };

      case '/reset-password':
        return {
          path: ROUTES.CHANGE_PASSWORD,
          requiresAuth: false,
          params: params || {},
        };

      case '/transaction-report':
        return { path: ROUTES.TRANSACTION_REPORT, requiresAuth: true };

      default:
        console.warn('Unrecognized universal link path:', cleanPath);
        return null;
    }
  };

  /**
   * Parse custom scheme links (com.ibank.app://...)
   */
  const parseCustomSchemeLink = (
    host: string | null,
    params: any,
  ): AppLinkConfig | null => {
    switch (host) {
      case 'home':
        return { path: ROUTES.HOME, requiresAuth: true };

      case 'login':
        return { path: ROUTES.LOGIN, requiresAuth: false };

      case 'register':
        return { path: ROUTES.REGISTER, requiresAuth: false };

      case 'transfer':
        return {
          path: ROUTES.TRANSFER,
          requiresAuth: true,
          params: params || {},
        };

      case 'cards':
        return { path: ROUTES.CARDS, requiresAuth: true };

      case 'settings':
        return { path: ROUTES.SETTING, requiresAuth: true };

      case 'forgot-password':
        return {
          path: ROUTES.FORGOT_PASSWORD,
          requiresAuth: false,
          params: params || {},
        };

      case 'transaction-report':
        return { path: ROUTES.TRANSACTION_REPORT, requiresAuth: true };

      default:
        console.warn('Unrecognized custom scheme host:', host);
        return null;
    }
  };

  /**
   * Navigate to the parsed app link destination
   */
  const handleAppLink = useCallback(
    (linkConfig: AppLinkConfig) => {
      const { path, params, requiresAuth, fallbackRoute } = linkConfig;

      // Check authentication requirement
      if (requiresAuth && !isAuthenticated) {
        router.push(ROUTES.LOGIN);
        return;
      }

      // If not authenticated and trying to access auth-only routes, redirect to login
      if (!requiresAuth && !isAuthenticated && path === ROUTES.HOME) {
        router.push(ROUTES.LOGIN);
        return;
      }

      try {
        // Navigate to the destination
        if (params && Object.keys(params).length > 0) {
          const queryString = new URLSearchParams(
            params as Record<string, string>,
          ).toString();
          router.push(`${path}?${queryString}` as any);
        } else {
          router.push(path as any);
        }

        console.log('Successfully navigated to app link:', path);
      } catch (error) {
        console.error('Error navigating to app link:', error);

        // Fallback navigation
        if (fallbackRoute) {
          router.push(fallbackRoute as any);
        } else {
          router.push(isAuthenticated ? ROUTES.HOME : ROUTES.LOGIN);
        }
      }
    },
    [router, isAuthenticated],
  );

  /**
   * Process incoming app link URL
   */
  const processAppLink = useCallback(
    (url: string | null) => {
      if (!url) return;

      console.log('Processing app link:', url);

      const linkConfig = parseAppLink(url);
      if (linkConfig) {
        handleAppLink(linkConfig);
      } else {
        router.push(isAuthenticated ? ROUTES.HOME : ROUTES.LOGIN);
      }
    },
    [parseAppLink, handleAppLink, router, isAuthenticated],
  );

  /**
   * Get initial URL when app is launched from a link
   */
  const handleInitialURL = useCallback(async () => {
    try {
      const initialUrl = await Linking.getInitialURL();
      if (initialUrl) {
        // Delay longer to ensure app is fully ready
        setTimeout(() => processAppLink(initialUrl), 1000);
      }
    } catch (error) {
      console.error('Error getting initial URL:', error);
    }
  }, [processAppLink]);

  /**
   * Handle URL changes while app is running
   */
  const handleURLChange = useCallback(
    (event: { url: string }) => {
      console.log('App link received while running:', event.url);
      processAppLink(event.url);
    },
    [processAppLink],
  );

  // Set up app link listeners
  useEffect(() => {
    // Handle initial URL when app starts
    handleInitialURL();

    // Listen for URL changes while app is running
    const subscription = Linking.addEventListener('url', handleURLChange);

    return () => {
      subscription?.remove();
    };
  }, [handleInitialURL, handleURLChange]);

  return {
    processAppLink,
    parseAppLink,
  };
};

export default useAppLinking;
