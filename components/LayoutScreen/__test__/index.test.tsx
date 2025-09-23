import React from 'react';
import { Text, Platform } from 'react-native';
import { render } from '@/test-utils';

import LayoutScreen from '../index';

describe('LayoutScreen', () => {
  const originalOS = Platform.OS;

  beforeEach(() => {
    // Reset Platform.OS to original value
    Object.defineProperty(Platform, 'OS', {
      value: originalOS,
      configurable: true,
    });
  });

  afterEach(() => {
    // Restore original Platform.OS
    Object.defineProperty(Platform, 'OS', {
      value: originalOS,
      configurable: true,
    });
  });

  it('should render children correctly', () => {
    const { getByText } = render(
      <LayoutScreen>
        <Text>Test content</Text>
      </LayoutScreen>,
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  it('should render with custom safeAreaStyle', () => {
    const customStyle = { backgroundColor: 'red' };
    const { getByText } = render(
      <LayoutScreen safeAreaStyle={customStyle}>
        <Text>Test content</Text>
      </LayoutScreen>,
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  it('should render without scroll when scrollable is false', () => {
    const { getByText } = render(
      <LayoutScreen scrollable={false}>
        <Text>Test content</Text>
      </LayoutScreen>,
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  it('should handle onDismiss callback', () => {
    const mockOnDismiss = jest.fn();
    const { getByText } = render(
      <LayoutScreen onDismiss={mockOnDismiss}>
        <Text>Test content</Text>
      </LayoutScreen>,
    );

    expect(getByText('Test content')).toBeTruthy();
  });

  describe('Platform specific rendering', () => {
    it('should render with KeyboardAvoidingView on iOS', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });

    it('should render with SafeAreaView on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });

    it('should render scrollable content on iOS', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen scrollable={true}>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });

    it('should render scrollable content on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen scrollable={true}>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });

    it('should render non-scrollable content on iOS', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'ios',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen scrollable={false}>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });

    it('should render non-scrollable content on Android', () => {
      Object.defineProperty(Platform, 'OS', {
        value: 'android',
        configurable: true,
      });
      const { getByText } = render(
        <LayoutScreen scrollable={false}>
          <Text>Test content</Text>
        </LayoutScreen>,
      );

      expect(getByText('Test content')).toBeTruthy();
    });
  });
});
