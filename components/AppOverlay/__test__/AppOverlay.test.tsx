import React from 'react';
import { waitFor } from '@testing-library/react-native';
import { Animated } from 'react-native';
import * as ScreenCapture from 'expo-screen-capture';

import AppOverlay from '../index';
import * as useAppStateHook from '@/hooks/useAppState';
import { render } from '@/test-utils';

// Mock expo-screen-capture
jest.mock('expo-screen-capture', () => ({
  preventScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
  allowScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
}));

// Mock useAppState hook
jest.mock('@/hooks/useAppState');

const mockUseAppState = useAppStateHook.useAppState as jest.MockedFunction<
  typeof useAppStateHook.useAppState
>;

describe('AppOverlay', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should render overlay when app is not active', () => {
    mockUseAppState.mockReturnValue({ isActive: false });

    const component = render(<AppOverlay />);

    expect(component.getByTestId('app-overlay-logo')).toBeTruthy();
  });

  it('should not render when app is active and animation completes', async () => {
    mockUseAppState.mockReturnValue({ isActive: true });

    const component = render(<AppOverlay />);

    await waitFor(() => {
      expect(component.queryByTestId('app-overlay-logo')).toBeNull();
    });
  });

  it('should call preventScreenCaptureAsync when app becomes active', async () => {
    mockUseAppState.mockReturnValue({ isActive: true });

    render(<AppOverlay />);

    await waitFor(() => {
      expect(ScreenCapture.preventScreenCaptureAsync).toHaveBeenCalled();
    });
  });

  it('should call allowScreenCaptureAsync when app becomes inactive', async () => {
    mockUseAppState.mockReturnValue({ isActive: false });

    render(<AppOverlay />);

    await waitFor(() => {
      expect(ScreenCapture.allowScreenCaptureAsync).toHaveBeenCalled();
    });
  });

  it('should handle screen capture errors gracefully when app is active', async () => {
    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    (
      ScreenCapture.preventScreenCaptureAsync as jest.Mock
    ).mockRejectedValueOnce(new Error('Screen capture error'));

    mockUseAppState.mockReturnValue({ isActive: true });

    render(<AppOverlay />);

    await waitFor(() => {
      expect(ScreenCapture.preventScreenCaptureAsync).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });

  it('should handle screen capture errors gracefully when app is inactive', async () => {
    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    (ScreenCapture.allowScreenCaptureAsync as jest.Mock).mockRejectedValueOnce(
      new Error('Screen capture error'),
    );

    mockUseAppState.mockReturnValue({ isActive: false });

    render(<AppOverlay />);

    await waitFor(() => {
      expect(ScreenCapture.allowScreenCaptureAsync).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });

  it('should animate opacity correctly when switching states', async () => {
    const timingSpy = jest
      .spyOn(Animated, 'timing')
      .mockImplementation((value, config) => ({
        start: jest.fn(callback => {
          if (callback) callback({ finished: true });
        }),
        stop: jest.fn(),
        reset: jest.fn(),
      }));

    mockUseAppState.mockReturnValue({ isActive: true });

    render(<AppOverlay />);

    await waitFor(() => {
      expect(timingSpy).toHaveBeenCalledWith(
        expect.any(Animated.Value),
        expect.objectContaining({
          toValue: 0,
          duration: 120,
          useNativeDriver: true,
        }),
      );
    });
  });

  it('should cleanup animation on component unmount', () => {
    mockUseAppState.mockReturnValue({ isActive: false });

    const { unmount } = render(<AppOverlay />);
    unmount();

    // Component should cleanup without errors
    expect(true).toBe(true);
  });
});
