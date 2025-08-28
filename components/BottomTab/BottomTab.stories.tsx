import type { Meta, StoryObj } from '@storybook/react';
import BottomTabCustom from './index';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import type { Route } from '@react-navigation/native';
import { View } from 'react-native';

const meta: Meta<typeof BottomTabCustom> = {
  title: 'components/BottomTab',
  component: BottomTabCustom,
};
export default meta;
type Story = StoryObj<typeof BottomTabCustom>;

// Helper to create a minimal mock of BottomTabBarProps
const makeProps = (activeIndex = 0): BottomTabBarProps => {
  const routes: Route<string>[] = [
    { key: 'index-1', name: 'index' },
    { key: 'search-1', name: 'search' },
    { key: 'messages-1', name: 'messages' },
    { key: 'setting-1', name: 'setting' },
  ];

  const state: BottomTabBarProps['state'] = {
    index: activeIndex,
    routes,
    key: 'root',
    routeNames: routes.map(r => r.name),
  } as BottomTabBarProps['state'];

  const descriptors = Object.fromEntries(
    routes.map(r => [
      r.key,
      {
        options: { title: r.name, tabBarAccessibilityLabel: `${r.name}-label` },
      },
    ]),
  ) as BottomTabBarProps['descriptors'];

  const navigation = {
    navigate: (name: string) => console.log('navigate ->', name),
    emit: () => ({ defaultPrevented: false }),
  } as unknown as BottomTabBarProps['navigation'];

  return { state, descriptors, navigation } as BottomTabBarProps;
};

export const Default: Story = {
  render: () => <BottomTabCustom {...makeProps(0)} />,
};

export const ActiveMiddle: Story = {
  render: () => <BottomTabCustom {...makeProps(1)} />,
};

export const ActiveLast: Story = {
  render: () => <BottomTabCustom {...makeProps(3)} />,
};

export const WrappedInContainer: Story = {
  render: () => (
    <View style={{ backgroundColor: '#fff', padding: 24 }}>
      <BottomTabCustom {...makeProps(2)} />
    </View>
  ),
};
