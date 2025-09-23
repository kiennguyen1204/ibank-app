import { renderHook, act } from '@testing-library/react-native';
import { useNavigation } from 'expo-router';
import { useScreenFocus } from '../useScreenFocus';

// Mock expo-router
jest.mock('expo-router', () => ({
  useNavigation: jest.fn(),
}));

describe('useScreenFocus', () => {
  let mockNavigation: any;

  beforeEach(() => {
    mockNavigation = {
      addListener: jest.fn(),
      removeListener: jest.fn(),
    };
    (useNavigation as jest.Mock).mockReturnValue(mockNavigation);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize with isFocused as false', () => {
    const { result } = renderHook(() => useScreenFocus());
    expect(result.current).toBe(false);
  });

  it('should add focus and blur listeners on mount', () => {
    renderHook(() => useScreenFocus());

    expect(mockNavigation.addListener).toHaveBeenCalledTimes(2);
    expect(mockNavigation.addListener).toHaveBeenCalledWith(
      'focus',
      expect.any(Function),
    );
    expect(mockNavigation.addListener).toHaveBeenCalledWith(
      'blur',
      expect.any(Function),
    );
  });

  it('should not update state for events with incorrect type', () => {
    const { result } = renderHook(() => useScreenFocus());

    const focusListener = mockNavigation.addListener.mock.calls.find(
      (call: any[]) => call[0] === 'focus',
    )[1];

    // Trigger with wrong type
    focusListener({ type: 'wrong-type' });

    expect(result.current).toBe(false);
  });

  it('should remove listeners on unmount', () => {
    const { unmount } = renderHook(() => useScreenFocus());

    unmount();

    expect(mockNavigation.removeListener).toHaveBeenCalledTimes(2);
    expect(mockNavigation.removeListener).toHaveBeenCalledWith(
      'focus',
      expect.any(Function),
    );
    expect(mockNavigation.removeListener).toHaveBeenCalledWith(
      'blur',
      expect.any(Function),
    );
  });

  it('should set isFocused to true when focus event is triggered', () => {
    const { result } = renderHook(() => useScreenFocus());

    const focusListener = mockNavigation.addListener.mock.calls.find(
      (call: any[]) => call[0] === 'focus',
    )[1];

    act(() => {
      focusListener({ type: 'focus' });
    });

    expect(result.current).toBe(true);
  });

  it('should set isFocused to false when blur event is triggered', () => {
    const { result } = renderHook(() => useScreenFocus());

    const blurListener = mockNavigation.addListener.mock.calls.find(
      (call: any[]) => call[0] === 'blur',
    )[1];

    act(() => {
      blurListener({ type: 'blur' });
    });

    expect(result.current).toBe(false);
  });
});
