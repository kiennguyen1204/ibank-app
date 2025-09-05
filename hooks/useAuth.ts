import { useMutation } from '@tanstack/react-query';
import { useCallback, useRef, useState } from 'react';
import { getAuth, signInWithPhoneNumber } from '@react-native-firebase/auth';

// Constants
import { ENDPOINTS, ERROR_MESSAGES } from '@/constants';

// Interfaces
import {
  AuthResponse,
  SignInPayload,
  SignUpPayload,
  TUser,
} from '@/interfaces';

// Services
import { get, post } from '@/services/http-request';

// Stores
import { useAuthStore } from '@/stores';

// Utils
import { cleanFirebaseError, toE164FromVN } from '@/utils';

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
    if (!phone)
      return {
        exists: false,
        user: null,
      };

    try {
      setIsLoading(true);

      const data = await get<{ exists: boolean; user: TUser }>(
        `${ENDPOINTS.EXISTS_PHONE}/${phone}`,
      );

      return data;
    } catch (_) {
      return {
        exists: false,
        user: null,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { checkPhone, isLoading };
};

export const useFirebasePhoneAuth = () => {
  const confirmRef = useRef<any | null>(null);
  const [sending, setSending] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendOtp = useCallback(async (vnFormattedPhone: string) => {
    try {
      setSending(true);
      setError(null);

      const e164 = toE164FromVN(vnFormattedPhone);

      const confirmation = await signInWithPhoneNumber(getAuth(), e164);

      confirmRef.current = confirmation;

      return true;
    } catch (e: any) {
      setError(e?.message);

      return false;
    } finally {
      setSending(false);
    }
  }, []);

  const confirmOtp = useCallback(async (code: string) => {
    if (!confirmRef.current) {
      setError(ERROR_MESSAGES.OTP_NOT_FOUND);
      return false;
    }
    try {
      setIsLoading(true);
      setError(null);

      await confirmRef.current.confirm(code);

      return true;
    } catch (e: any) {
      const rawMessage = e?.message || '';
      const cleanMessage = cleanFirebaseError(rawMessage);
      setError(cleanMessage);

      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { sendOtp, confirmOtp, sending, isLoading, error };
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: async ({
      password,
      userId,
    }: {
      password: string;
      userId: string;
    }) => {
      if (!password) return;

      return await post(ENDPOINTS.RESET_PASSWORD, {
        id: userId,
        password,
      });
    },
  });
};
