import { renderHook, act } from '@/test-utils';
import { AppState } from 'react-native';
import { useAppState } from '../useAppState';
import * as utils from '@/utils';

// Mock React Native AppState
jest.mock('react-native', () => ({
  AppState: {
    addEventListener: jest.fn(),
  },
}));

// Mock utils
jest.mock('@/utils', () => ({
  isIOS: jest.fn(),
}));

const mockAppState = AppState as jest.Mocked<typeof AppState>;
const mockUtils = utils as jest.Mocked<typeof utils>;

describe('useAppState', () => {
  let mockSubscription: { remove: jest.Mock };

  beforeEach(() => {
    jest.clearAllMocks();
    mockSubscription = { remove: jest.fn() };
    mockAppState.addEventListener.mockReturnValue(mockSubscription as any);
    mockUtils.isIOS.mockReturnValue(false);
  });

  it('should initialize with isActive true', () => {
    const { result } = renderHook(() => useAppState());
    const hook = result.current as ReturnType<typeof useAppState>;

    expect(hook.isActive).toBe(true);
  });

  it('should add event listener for app state changes', () => {
    renderHook(() => useAppState());

    expect(mockAppState.addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('should handle active state change', () => {
    const onActive = jest.fn();
    const { result } = renderHook(() => useAppState({ onActive }));

    // Get the callback passed to addEventListener
    const changeCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'change',
    )?.[1];

    act(() => {
      changeCallback?.('active');
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(true);
    expect(onActive).toHaveBeenCalled();
  });

  it('should handle inactive state change', () => {
    const onInactive = jest.fn();
    const { result } = renderHook(() => useAppState({ onInactive }));

    const changeCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'change',
    )?.[1];

    act(() => {
      changeCallback?.('inactive');
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(false);
    expect(onInactive).toHaveBeenCalled();
  });

  it('should handle background state change', () => {
    const onInactive = jest.fn();
    const { result } = renderHook(() => useAppState({ onInactive }));

    const changeCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'change',
    )?.[1];

    act(() => {
      changeCallback?.('background');
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(false);
    expect(onInactive).toHaveBeenCalled();
  });

  it('should add blur and focus listeners on Android', () => {
    mockUtils.isIOS.mockReturnValue(false);

    renderHook(() => useAppState());

    expect(mockAppState.addEventListener).toHaveBeenCalledWith(
      'blur',
      expect.any(Function),
    );
    expect(mockAppState.addEventListener).toHaveBeenCalledWith(
      'focus',
      expect.any(Function),
    );
  });

  it('should not add blur and focus listeners on iOS', () => {
    mockUtils.isIOS.mockReturnValue(true);

    renderHook(() => useAppState());

    // Only 'change' listener should be added
    expect(mockAppState.addEventListener).toHaveBeenCalledTimes(1);
    expect(mockAppState.addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('should handle blur event on Android', () => {
    mockUtils.isIOS.mockReturnValue(false);
    const { result } = renderHook(() => useAppState());

    const blurCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'blur',
    )?.[1];

    act(() => {
      blurCallback?.('blur' as any);
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(false);
  });

  it('should handle focus event on Android', () => {
    mockUtils.isIOS.mockReturnValue(false);
    const { result } = renderHook(() => useAppState());

    const focusCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'focus',
    )?.[1];

    act(() => {
      focusCallback?.('focus' as any);
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(true);
  });

  it('should remove listeners on unmount', () => {
    const { unmount } = renderHook(() => useAppState());

    unmount();

    expect(mockSubscription.remove).toHaveBeenCalled();
  });

  it('should work without options', () => {
    const { result } = renderHook(() => useAppState());

    const changeCallback = mockAppState.addEventListener.mock.calls.find(
      call => call[0] === 'change',
    )?.[1];

    act(() => {
      changeCallback?.('active');
    });

    const hook = result.current as ReturnType<typeof useAppState>;
    expect(hook.isActive).toBe(true);
  });

  it('should handle edge case where listeners are undefined on Android', () => {
    mockUtils.isIOS.mockReturnValue(false);
    mockAppState.addEventListener
      .mockReturnValueOnce(mockSubscription as any) // change listener
      .mockReturnValueOnce(undefined as any) // blur listener
      .mockReturnValueOnce(undefined as any); // focus listener

    const { unmount } = renderHook(() => useAppState());

    // Should not throw error when removing undefined listeners
    expect(() => unmount()).not.toThrow();
  });
});
