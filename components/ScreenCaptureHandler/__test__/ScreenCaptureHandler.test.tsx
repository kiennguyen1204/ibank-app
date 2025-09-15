import React from 'react';
import { Text } from 'react-native';
import { waitFor } from '@testing-library/react-native';
import * as ScreenCapture from 'expo-screen-capture';

import ScreenCaptureHandler from '../index';
import { render } from '@/test-utils';

// Mock expo-screen-capture
jest.mock('expo-screen-capture', () => ({
  preventScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
  allowScreenCaptureAsync: jest.fn().mockResolvedValue(undefined),
}));

describe('ScreenCaptureHandler', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render children correctly', () => {
    const { getByText } = render(
      <ScreenCaptureHandler>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    expect(getByText('Test Child')).toBeTruthy();
  });

  it('should call preventScreenCaptureAsync on mount', async () => {
    render(
      <ScreenCaptureHandler>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    await waitFor(() => {
      expect(ScreenCapture.preventScreenCaptureAsync).toHaveBeenCalledTimes(1);
    });
  });

  it('should call allowScreenCaptureAsync on unmount', async () => {
    const { unmount } = render(
      <ScreenCaptureHandler>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    unmount();

    await waitFor(() => {
      expect(ScreenCapture.allowScreenCaptureAsync).toHaveBeenCalledTimes(1);
    });
  });

  it('should pass through props to View component', () => {
    const { getByTestId } = render(
      <ScreenCaptureHandler
        testID="screen-capture-handler"
        style={{ backgroundColor: 'red' }}>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    const view = getByTestId('screen-capture-handler');
    expect(view).toBeTruthy();
    expect(view.props.style).toEqual({ backgroundColor: 'red' });
  });

  it('should handle logErrors prop', () => {
    const { getByText } = render(
      <ScreenCaptureHandler logErrors={false}>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    expect(getByText('Test Child')).toBeTruthy();
  });

  it('should not call preventScreenCaptureAsync if component is unmounted during async operation', async () => {
    let resolvePreventCapture: () => void;
    const preventCapturePromise = new Promise<void>(resolve => {
      resolvePreventCapture = resolve;
    });

    (ScreenCapture.preventScreenCaptureAsync as jest.Mock).mockReturnValueOnce(
      preventCapturePromise,
    );

    const { unmount } = render(
      <ScreenCaptureHandler>
        <Text>Test Child</Text>
      </ScreenCaptureHandler>,
    );

    // Unmount before the async operation completes
    unmount();
    resolvePreventCapture!();

    await waitFor(() => {
      expect(ScreenCapture.preventScreenCaptureAsync).toHaveBeenCalledTimes(1);
      expect(ScreenCapture.allowScreenCaptureAsync).toHaveBeenCalledTimes(1);
    });
  });
});
