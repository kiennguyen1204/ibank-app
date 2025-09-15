import type { Meta, StoryObj } from '@storybook/react';
import { View, Text } from 'react-native';
import Avatar from './index';

const meta: Meta<typeof Avatar> = {
  title: 'components/Avatar',
  component: Avatar,
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {},
};

export const DifferentSizes: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16, alignItems: 'center' }}>
      <Avatar size={30} />
      <Avatar size={50} />
      <Avatar size={70} />
      <Avatar size={100} />
    </View>
  ),
};

export const WithCustomImage: Story = {
  args: {
    avatarUrl: 'https://picsum.photos/200/200?random=1',
    size: 80,
  },
};

export const VariousSizesWithCustomImage: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16, alignItems: 'center' }}>
      <Avatar avatarUrl="https://picsum.photos/200/200?random=2" size={40} />
      <Avatar avatarUrl="https://picsum.photos/200/200?random=3" size={60} />
      <Avatar avatarUrl="https://picsum.photos/200/200?random=4" size={80} />
      <Avatar avatarUrl="https://picsum.photos/200/200?random=5" size={120} />
    </View>
  ),
};

export const InContext: Story = {
  render: () => (
    <View style={{ gap: 16, padding: 16 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 12,
          backgroundColor: '#f5f5f5',
          borderRadius: 8,
          gap: 12,
        }}>
        <Avatar size={40} />
        <View>
          <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>
            John Doe
          </Text>
          <Text style={{ fontSize: 14, color: '#666' }}>Software Engineer</Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          padding: 12,
          backgroundColor: '#f5f5f5',
          borderRadius: 8,
          gap: 12,
        }}>
        <Avatar avatarUrl="https://picsum.photos/200/200?random=6" size={50} />
        <View>
          <Text style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 4 }}>
            Jane Smith
          </Text>
          <Text style={{ fontSize: 14, color: '#666' }}>Product Manager</Text>
        </View>
      </View>
    </View>
  ),
};
