import type { Meta, StoryObj } from '@storybook/react';
import { CardItem } from '@/components';

const meta: Meta<typeof CardItem> = {
  title: 'components/CardItem',
  component: CardItem,
};
export default meta;
type Story = StoryObj<typeof CardItem>;

export const Default: Story = {
  args: {
    icon: 'wallet',
    title: 'Account and Card',
  },
};

export const WithOnPress: Story = {
  args: {
    icon: 'wallet',
    title: 'Pressable Card',
    onPress: () => alert('Pressed!'),
  },
};
