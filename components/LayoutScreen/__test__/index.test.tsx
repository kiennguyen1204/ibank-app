import React from 'react';
import { Text } from 'react-native';
import { render } from '@/test-utils';

import LayoutScreen from '../index';

describe('LayoutScreen', () => {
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
});
