import { useMutation } from '@tanstack/react-query';
import { useCallback, useState } from 'react';

// Constants
import { ENDPOINTS } from '@/constants';

// Interfaces
import { AuthResponse, SignInPayload, SignUpPayload } from '@/interfaces';

// Services
import { get, post } from '@/services/http-request';

// Stores
import { useAuthStore } from '@/stores';

export const useAuthSignIn = () => {
  const [setAuthenticated, setAccessToken, setAuth] = useAuthStore(state => [
    state.setAuthenticated,
    state.setAccessToken,
    state.setAuth,
  ]);

  return useMutation<AuthResponse, Error, SignInPayload>({
    mutationFn: async (payload: SignInPayload) => {
      return await post(ENDPOINTS.LOGIN, payload);
    },
    onSuccess: async (res: AuthResponse) => {
      const { accessToken, user } = res || {};

      setAuthenticated(true);
      await setAccessToken(accessToken, user?.id, user);
      setAuth(user);
    },
  });
};

export const useAuthSignUp = () => {
  const [setAuthenticated, setAccessToken, setUser] = useAuthStore(state => [
    state.setAuthenticated,
    state.setAccessToken,
    state.setAuth,
  ]);

  return useMutation<AuthResponse, Error, SignUpPayload>({
    mutationFn: async (payload: SignUpPayload) => {
      return post(ENDPOINTS.REGISTER, payload);
    },

    onSuccess: async res => {
      const { user, accessToken } = res;

      setUser(user);
      await setAccessToken(accessToken, user?.id, user);
      setAuthenticated(true);
    },
  });
};

export const useCheckPhoneExists = () => {
  const [isLoading, setIsLoading] = useState(false);

  const checkPhone = useCallback(async (phone: string) => {
    if (!phone) {
      return false;
    }

    try {
      setIsLoading(true);

      const data = await get<{ exists: boolean }>(
        `${ENDPOINTS.EXISTS_PHONE}/${phone}`,
      );

      return data.exists;
    } catch (_) {
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { checkPhone, isLoading };
};
