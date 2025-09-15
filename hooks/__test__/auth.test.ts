import { act } from '@testing-library/react-native';
import { renderHook } from 'test-utils';

// Services
import { post, get } from '@/services/http-request';

// Constants
import { SERVER_ERROR_MESSAGES } from '@/constants';

// Interfaces
import { AuthResponse } from '@/interfaces';

// Stores
import { useAuthStore } from '@/stores';

// Hooks
import {
  useAuthSignIn,
  useAuthSignUp,
  useCheckPhoneExists,
  useFirebasePhoneAuth,
  useChangePassword,
} from '@/hooks/useAuth';

jest.mock('@/services/http-request', () => ({
  post: jest.fn(),
  get: jest.fn(),
}));

jest.mock('@/stores/useAuth', () => ({
  useAuthStore: jest.fn(),
}));

jest.mock('@react-native-firebase/auth', () => ({
  getAuth: jest.fn(() => ({})),
  signInWithPhoneNumber: jest.fn(async (_auth, _phone) => ({
    verificationId: 'test-verification-id',
    confirm: jest.fn(async _code => ({ user: { uid: 'uid-test' } })),
  })),
  PhoneAuthProvider: {
    credential: jest.fn((verificationId: string, code: string) => ({
      providerId: 'phone',
      verificationId,
      code,
    })),
  },
  signInWithCredential: jest.fn(async (_auth, _credential) => ({
    user: { uid: 'uid-test' },
  })),
}));

const mockSetAuth = jest.fn();

const mockSetAuthenticated = jest.fn();
const mockSetAccessToken = jest.fn();

describe('useAuthLogin', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (useAuthStore as unknown as jest.Mock).mockImplementation(cb =>
      cb({
        setAuthenticated: mockSetAuthenticated,
        setAccessToken: mockSetAccessToken,
        setAuth: mockSetAuth,
      }),
    );
  });

  it('calls setAuth on successful login', async () => {
    const mockResponse = {
      accessToken: 'token123',
      user: { id: 1, username: 'test' },
    };

    (post as jest.MockedFunction<typeof post>).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useAuthSignIn());
    const login = result.current as ReturnType<typeof useAuthSignIn>;

    await act(async () => {
      await login.mutateAsync({ email: 'test', password: '123456' });
    });

    expect(post).toHaveBeenCalledWith('/login', {
      email: 'test',
      password: '123456',
    });

    expect(mockSetAuth).toHaveBeenCalledWith(mockResponse.user);
  });

  it('handles error object correctly', async () => {
    const error = new Error('Invalid credentials');
    (post as jest.MockedFunction<typeof post>).mockRejectedValue(error);

    const { result } = renderHook(() => useAuthSignIn());
    const login = result.current as ReturnType<typeof useAuthSignIn>;

    await act(async () => {
      await expect(
        login.mutateAsync({ email: 'test', password: 'wrongpass' }),
      ).rejects.toThrow('Invalid credentials');
    });
  });

  it('handles string error correctly', async () => {
    (post as jest.MockedFunction<typeof post>).mockRejectedValue(
      'Internal Server Error: Something went wrong on our end.',
    );

    const { result } = renderHook(() => useAuthSignIn());
    const login = result.current as ReturnType<typeof useAuthSignIn>;

    await act(async () => {
      await expect(
        login.mutateAsync({ email: 'test', password: 'wrongpass' }),
      ).rejects.toBe(SERVER_ERROR_MESSAGES[500]);
    });
  });
});

describe('useAuthSignUp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useAuthStore as unknown as jest.Mock).mockImplementation(cb =>
      cb({
        setAuthenticated: mockSetAuthenticated,
        setAccessToken: mockSetAccessToken,
        setAuth: mockSetAuth,
      }),
    );
  });

  it('calls setAuth on successful sign up', async () => {
    const mockResponse: AuthResponse = {
      accessToken: 'fake-token-123',
      user: {
        id: '2',
        name: 'newuser',
        email: 'newuser@example.com',
        avatar: 'avatar-url',
      },
    };

    (post as jest.Mock).mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useAuthSignUp());
    const signup = result.current as ReturnType<typeof useAuthSignUp>;

    await act(async () => {
      await signup.mutateAsync({
        name: 'newuser',
        email: 'test@example.com',
        password: 'abc123',
        avatar: 'avatar-url',
      });
    });

    expect(post).toHaveBeenCalledWith('/register', {
      name: 'newuser',
      email: 'test@example.com',
      password: 'abc123',
      avatar: 'avatar-url',
    });

    expect(mockSetAuth).toHaveBeenCalledWith(mockResponse.user);
  });

  it('handles object error correctly', async () => {
    const error = new Error('Email already exists');
    (post as jest.Mock).mockRejectedValue(error);

    const { result } = renderHook(() => useAuthSignUp());
    const signup = result.current as ReturnType<typeof useAuthSignUp>;

    await act(async () => {
      await expect(
        signup.mutateAsync({
          name: 'newuser',
          email: 'test@example.com',
          password: 'abc123',
          avatar: 'avatar-url',
        }),
      ).rejects.toThrow('Email already exists');
    });
  });

  it('handles string error correctly', async () => {
    (post as jest.Mock).mockRejectedValue(
      new Error(SERVER_ERROR_MESSAGES[500]),
    );

    const { result } = renderHook(() => useAuthSignUp());
    const signup = result.current as ReturnType<typeof useAuthSignUp>;

    await act(async () => {
      await expect(
        signup.mutateAsync({
          name: 'newuser',
          email: 'test@example.com',
          password: 'abc123',
          avatar: 'avatar-url',
        }),
      ).rejects.toThrow(SERVER_ERROR_MESSAGES[500]);
    });
  });
});

describe('useCheckPhoneExists', () => {
  const mockGet = get as jest.MockedFunction<typeof get>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return user data when phone exists', async () => {
    const mockResponse = {
      exists: true,
      user: { id: '1', name: 'John Doe', phone: '0912345678' },
    };
    mockGet.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useCheckPhoneExists());

    await act(async () => {
      const response = await (result.current as any).checkPhone('0912345678');
      expect(response).toEqual(mockResponse);
    });

    expect(mockGet).toHaveBeenCalledWith('/exists/phone/0912345678');
  });

  it('should return null when phone does not exist', async () => {
    const mockResponse = { exists: false, user: null };
    mockGet.mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useCheckPhoneExists());

    await act(async () => {
      const response = await (result.current as any).checkPhone('0912345678');
      expect(response).toEqual(mockResponse);
    });
  });

  it('should handle empty phone input', async () => {
    const { result } = renderHook(() => useCheckPhoneExists());

    await act(async () => {
      const response = await (result.current as any).checkPhone('');
      expect(response).toEqual({ exists: false, user: null });
    });

    expect(mockGet).not.toHaveBeenCalled();
  });

  it('should handle API errors gracefully', async () => {
    mockGet.mockRejectedValue(new Error('Network error'));

    const { result } = renderHook(() => useCheckPhoneExists());

    await act(async () => {
      const response = await (result.current as any).checkPhone('0912345678');
      expect(response).toEqual({ exists: false, user: null });
    });
  });
});

describe('useFirebasePhoneAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should handle OTP send error', async () => {
    const mockSignInWithPhoneNumber =
      require('@react-native-firebase/auth').signInWithPhoneNumber;
    mockSignInWithPhoneNumber.mockRejectedValue(new Error('Firebase error'));

    const { result } = renderHook(() => useFirebasePhoneAuth());

    await act(async () => {
      const success = await (result.current as any).sendOtp('0912345678');
      expect(success).toBe(false);
    });

    expect((result.current as any).error).toBe('Firebase error');
  });

  it('should handle OTP confirmation error when no OTP sent', async () => {
    const { result } = renderHook(() => useFirebasePhoneAuth());

    await act(async () => {
      const success = await (result.current as any).confirmOtp('123456');
      expect(success).toBe(false);
    });

    expect((result.current as any).error).toBe(
      'OTP session not found. Please request a new code.',
    );
  });

  it('should handle OTP confirmation error with invalid code', async () => {
    // Mock a failing confirmation
    const mockSignInWithPhoneNumber =
      require('@react-native-firebase/auth').signInWithPhoneNumber;
    mockSignInWithPhoneNumber.mockResolvedValue({
      confirm: jest
        .fn()
        .mockRejectedValue(new Error('Invalid verification code')),
    });

    const { result } = renderHook(() => useFirebasePhoneAuth());

    // First send OTP
    await act(async () => {
      await (result.current as any).sendOtp('0912345678');
    });

    // Then try to confirm with invalid code
    await act(async () => {
      const success = await (result.current as any).confirmOtp('000000');
      expect(success).toBe(false);
    });

    expect((result.current as any).error).toBe('Invalid verification code');
  });
});

describe('useChangePassword', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should change password successfully', async () => {
    (post as jest.Mock).mockResolvedValue({ success: true });

    const { result } = renderHook(() => useChangePassword());

    await act(async () => {
      const response = await (result.current as any).mutateAsync({
        password: 'newpassword123',
        userId: 'user1',
      });
      expect(response).toEqual({ success: true });
    });

    expect(post).toHaveBeenCalledWith('/reset-password', {
      id: 'user1',
      password: 'newpassword123',
    });
  });

  it('should handle empty password', async () => {
    const { result } = renderHook(() => useChangePassword());

    await act(async () => {
      const response = await (result.current as any).mutateAsync({
        password: '',
        userId: 'user1',
      });
      expect(response).toBeUndefined();
    });

    expect(post).not.toHaveBeenCalled();
  });
});
