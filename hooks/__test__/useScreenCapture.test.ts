import { renderHook, waitFor } from '@testing-library/react-native';
import { AppState } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';
import { useScreenCapture } from '../useScreenCapture';

// Mock expo-screen-capture
jest.mock('expo-screen-capture', () => ({
  preventScreenCaptureAsync: jest.fn(),
  allowScreenCaptureAsync: jest.fn(),
}));

// Mock AppState
jest.mock('react-native', () => ({
  AppState: {
    addEventListener: jest.fn(),
  },
}));

describe('useScreenCapture', () => {
  const mockPreventScreenCapture =
    ScreenCapture.preventScreenCaptureAsync as jest.MockedFunction<
      typeof ScreenCapture.preventScreenCaptureAsync
    >;
  const mockAllowScreenCapture =
    ScreenCapture.allowScreenCaptureAsync as jest.MockedFunction<
      typeof ScreenCapture.allowScreenCaptureAsync
    >;
  const mockAddEventListener = AppState.addEventListener as jest.MockedFunction<
    typeof AppState.addEventListener
  >;

  beforeEach(() => {
    jest.clearAllMocks();
    mockPreventScreenCapture.mockResolvedValue();
    mockAllowScreenCapture.mockResolvedValue();
    mockAddEventListener.mockReturnValue({
      remove: jest.fn(),
    } as any);
  });

  it('should prevent screen capture on mount by default', () => {
    renderHook(() => useScreenCapture());

    expect(mockPreventScreenCapture).toHaveBeenCalledTimes(1);
  });

  it('should not prevent screen capture on mount when preventOnMount is false', () => {
    renderHook(() => useScreenCapture({ preventOnMount: false }));

    expect(mockPreventScreenCapture).not.toHaveBeenCalled();
  });

  it('should add AppState event listener', () => {
    renderHook(() => useScreenCapture());

    expect(mockAddEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    );
  });

  it('should return control functions', () => {
    const { result } = renderHook(() => useScreenCapture());

    expect(result.current).toHaveProperty('preventScreenCapture');
    expect(result.current).toHaveProperty('allowScreenCapture');
    expect(typeof result.current.preventScreenCapture).toBe('function');
    expect(typeof result.current.allowScreenCapture).toBe('function');
  });

  it('should handle errors gracefully', async () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
    mockPreventScreenCapture.mockRejectedValue(new Error('Test error'));

    renderHook(() => useScreenCapture());

    // Wait for async operation to complete
    await waitFor(
      () => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Failed to prevent initial screen capture:',
          expect.any(Error),
        );
      },
      { timeout: 1000 },
    );

    consoleSpy.mockRestore();
  }, 10000);

  it('should not log errors when logErrors is false', async () => {
    const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
    mockPreventScreenCapture.mockRejectedValue(new Error('Test error'));

    renderHook(() => useScreenCapture({ logErrors: false }));

    // Wait for async operation to complete
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(consoleSpy).not.toHaveBeenCalled();

    consoleSpy.mockRestore();
  }, 10000);

  describe('App state handling', () => {
    let appStateHandler: any;

    beforeEach(() => {
      mockAddEventListener.mockImplementation((event, handler) => {
        appStateHandler = handler;
        return { remove: jest.fn() };
      });
    });

    it('should prevent screen capture when app goes to background', async () => {
      renderHook(() => useScreenCapture());

      await appStateHandler('background');

      expect(mockPreventScreenCapture).toHaveBeenCalledTimes(2); // Once on mount, once on background
    });

    it('should prevent screen capture when app becomes inactive', async () => {
      renderHook(() => useScreenCapture());

      await appStateHandler('inactive');

      expect(mockPreventScreenCapture).toHaveBeenCalledTimes(2); // Once on mount, once on inactive
    });

    it('should allow screen capture when app becomes active if allowOnActive is true', async () => {
      renderHook(() => useScreenCapture({ allowOnActive: true }));

      await appStateHandler('active');

      expect(mockAllowScreenCapture).toHaveBeenCalledTimes(1);
    });

    it('should not allow screen capture when app becomes active if allowOnActive is false', async () => {
      renderHook(() => useScreenCapture({ allowOnActive: false }));

      await appStateHandler('active');

      expect(mockAllowScreenCapture).not.toHaveBeenCalled();
    });

    it('should handle errors when changing app state with logging enabled', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockPreventScreenCapture.mockRejectedValue(new Error('Background error'));

      renderHook(() => useScreenCapture({ logErrors: true }));

      await appStateHandler('background');

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Failed to handle app state change screen capture:',
          expect.any(Error),
        );
      });

      consoleSpy.mockRestore();
    });

    it('should not log errors when changing app state with logging disabled', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockPreventScreenCapture.mockRejectedValue(new Error('Background error'));

      renderHook(() => useScreenCapture({ logErrors: false }));

      await appStateHandler('background');

      // Wait for async operation
      await new Promise(resolve => setTimeout(resolve, 100));

      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });

    it('should not execute handler after component unmount', async () => {
      const { unmount } = renderHook(() => useScreenCapture());

      unmount();

      // Clear previous calls
      mockPreventScreenCapture.mockClear();

      await appStateHandler('background');

      expect(mockPreventScreenCapture).not.toHaveBeenCalled();
    });
  });

  describe('Manual control functions', () => {
    it('should call preventScreenCaptureAsync when preventScreenCapture is called', async () => {
      const { result } = renderHook(() => useScreenCapture());

      await result.current.preventScreenCapture();

      expect(mockPreventScreenCapture).toHaveBeenCalledTimes(2); // Once on mount, once manually
    });

    it('should call allowScreenCaptureAsync when allowScreenCapture is called', async () => {
      const { result } = renderHook(() => useScreenCapture());

      await result.current.allowScreenCapture();

      expect(mockAllowScreenCapture).toHaveBeenCalledTimes(1);
    });

    it('should handle errors in preventScreenCapture with logging', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockPreventScreenCapture.mockRejectedValue(
        new Error('Manual prevent error'),
      );

      const { result } = renderHook(() =>
        useScreenCapture({ logErrors: true }),
      );

      await result.current.preventScreenCapture();

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to prevent screen capture:',
        expect.any(Error),
      );

      consoleSpy.mockRestore();
    });

    it('should handle errors in allowScreenCapture with logging', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockAllowScreenCapture.mockRejectedValue(new Error('Manual allow error'));

      const { result } = renderHook(() =>
        useScreenCapture({ logErrors: true }),
      );

      await result.current.allowScreenCapture();

      expect(consoleSpy).toHaveBeenCalledWith(
        'Failed to allow screen capture:',
        expect.any(Error),
      );

      consoleSpy.mockRestore();
    });

    it('should not log errors in manual functions when logErrors is false', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockPreventScreenCapture.mockRejectedValue(
        new Error('Manual prevent error'),
      );

      const { result } = renderHook(() =>
        useScreenCapture({ logErrors: false }),
      );

      await result.current.preventScreenCapture();

      expect(consoleSpy).not.toHaveBeenCalled();

      consoleSpy.mockRestore();
    });
  });

  describe('Cleanup behavior', () => {
    it('should remove event listener on unmount', () => {
      const mockRemove = jest.fn();
      mockAddEventListener.mockReturnValue({ remove: mockRemove });

      const { unmount } = renderHook(() => useScreenCapture());

      unmount();

      expect(mockRemove).toHaveBeenCalled();
    });

    it('should allow screen capture on cleanup when preventOnMount and allowOnActive are both true', async () => {
      const { unmount } = renderHook(() =>
        useScreenCapture({ preventOnMount: true, allowOnActive: true }),
      );

      unmount();

      // Wait for cleanup async operation
      await new Promise(resolve => setTimeout(resolve, 100));

      expect(mockAllowScreenCapture).toHaveBeenCalled();
    });

    it('should not allow screen capture on cleanup when allowOnActive is false', async () => {
      const { unmount } = renderHook(() =>
        useScreenCapture({ preventOnMount: true, allowOnActive: false }),
      );

      unmount();

      // Wait for potential cleanup async operation
      await new Promise(resolve => setTimeout(resolve, 100));

      expect(mockAllowScreenCapture).not.toHaveBeenCalled();
    });

    it('should handle cleanup errors gracefully', async () => {
      const consoleSpy = jest.spyOn(console, 'warn').mockImplementation();
      mockAllowScreenCapture.mockRejectedValue(new Error('Cleanup error'));

      const { unmount } = renderHook(() =>
        useScreenCapture({
          preventOnMount: true,
          allowOnActive: true,
          logErrors: true,
        }),
      );

      unmount();

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Failed to allow screen capture on cleanup:',
          expect.any(Error),
        );
      });

      consoleSpy.mockRestore();
    });
  });

  describe('Option dependencies', () => {
    it('should re-run effect when preventOnMount changes', () => {
      const { rerender } = renderHook(
        ({ preventOnMount }) => useScreenCapture({ preventOnMount }),
        { initialProps: { preventOnMount: true } },
      );

      mockPreventScreenCapture.mockClear();

      rerender({ preventOnMount: false });

      // Effect should re-run but not call prevent since preventOnMount is now false
      expect(mockPreventScreenCapture).not.toHaveBeenCalled();
    });

    it('should re-run effect when allowOnActive changes', () => {
      const { rerender } = renderHook(
        ({ allowOnActive }) => useScreenCapture({ allowOnActive }),
        { initialProps: { allowOnActive: false } },
      );

      const callCount = mockAddEventListener.mock.calls.length;

      rerender({ allowOnActive: true });

      // Effect should re-run and add event listener again
      expect(mockAddEventListener).toHaveBeenCalledTimes(callCount + 1);
    });

    it('should re-run effect when logErrors changes', () => {
      const { rerender } = renderHook(
        ({ logErrors }) => useScreenCapture({ logErrors }),
        { initialProps: { logErrors: true } },
      );

      const callCount = mockAddEventListener.mock.calls.length;

      rerender({ logErrors: false });

      // Effect should re-run and add event listener again
      expect(mockAddEventListener).toHaveBeenCalledTimes(callCount + 1);
    });
  });
});
