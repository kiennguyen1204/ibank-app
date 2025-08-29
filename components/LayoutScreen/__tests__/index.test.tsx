import React from 'react';
import { Text, View } from 'react-native';
import { render, fireEvent } from 'test-utils';

import LayoutScreen from '../index';

describe('LayoutScreen', () => {
  it('renders children inside a scroll container by default', () => {
    const res = render(
      <LayoutScreen accessibilityLabel="My screen">
        <Text>Child content</Text>
      </LayoutScreen>,
    );

    expect(res.getByText('Child content')).toBeTruthy();
    // accessibilityLabel should be applied to the scroll container
    const containers = res.root.findAllByProps({
      accessibilityLabel: 'My screen container',
    });
    expect(containers.length).toBeGreaterThan(0);
  });

  it('renders children directly when scrollable is false', () => {
    const res2 = render(
      <LayoutScreen scrollable={false}>
        <Text>Direct child</Text>
      </LayoutScreen>,
    );

    expect(res2.getByText('Direct child')).toBeTruthy();
    // There should be no default content container accessibility label when not scrollable
    const containers2 = res2.root.findAllByProps({
      accessibilityLabel: 'content container',
    });
    expect(containers2.length).toBe(0);
  });

  it('calls onDismiss when pressing the dismiss wrapper', () => {
    const onDismiss = jest.fn();

    const res3 = render(
      <LayoutScreen onDismiss={onDismiss}>
        <View />
      </LayoutScreen>,
    );

    const dismissNodes = res3.root.findAllByProps({
      accessibilityLabel: 'Dismiss keyboard',
    });
    expect(dismissNodes.length).toBeGreaterThan(0);
    fireEvent.press(dismissNodes[0]);
    expect(onDismiss).toHaveBeenCalled();
  });

  it('uses default accessibility label when none is provided', () => {
    const res4 = render(
      <LayoutScreen>
        <Text>Content</Text>
      </LayoutScreen>,
    );

    // should render the default container label
    const containers4 = res4.root.findAllByProps({
      accessibilityLabel: 'content container',
    });
    expect(containers4.length).toBeGreaterThan(0);
  });
});
