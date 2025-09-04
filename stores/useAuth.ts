import * as SecureStore from 'expo-secure-store';
import { createWithEqualityFn } from 'zustand/traditional';

import { KEYCHAIN_SERVICE } from '@/constants';

// Types
import { TUser } from '@/interfaces';

interface AuthState {
  isAuthenticated: boolean;
  accessToken: string;
  user: Omit<TUser, 'password'>;
  userId: string;
}

interface AuthStore extends AuthState {
  setAuthenticated: (isAuthenticated: boolean) => void;
  setAuth: (user: Omit<TUser, 'password'>) => void;
  setAccessToken: (
    accessToken: string,
    userId: string,
    user: Omit<TUser, 'password'>,
  ) => Promise<void>;
  loadAccessToken: () => Promise<void>;
  clearAuth: () => Promise<void>;
}

const INITIAL_AUTH_STATE = {
  isAuthenticated: false,
  accessToken: '',
  user: {} as Omit<TUser, 'password'>,
  userId: '',
};

export const useAuthStore = createWithEqualityFn<AuthStore>(set => ({
  ...INITIAL_AUTH_STATE,

  setAuthenticated: isAuthenticated => {
    set({ isAuthenticated });
  },

  setAccessToken: async (
    accessToken: string,
    userId: string,
    user: Omit<TUser, 'password'>,
  ) => {
    const data = JSON.stringify({ accessToken, userId, user });
    await SecureStore.setItemAsync(KEYCHAIN_SERVICE, data);

    set({ accessToken, isAuthenticated: true, userId, user });
  },

  setAuth: user => {
    set({
      user,
    });
  },

  loadAccessToken: async () => {
    const credentials = await SecureStore.getItemAsync(KEYCHAIN_SERVICE);

    if (credentials) {
      const { accessToken, userId, user } = JSON.parse(credentials);

      set({
        accessToken,
        isAuthenticated: true,
        userId: userId,
        user,
      });
    }
  },

  clearAuth: async () => {
    await SecureStore.deleteItemAsync(KEYCHAIN_SERVICE);
    set({ ...INITIAL_AUTH_STATE });
  },
}));
