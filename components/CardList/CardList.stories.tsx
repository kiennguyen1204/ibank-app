import type { Meta, StoryObj } from '@storybook/react';
import { CardList } from '@/components';
import { mockCardList } from '@/mocks/mockCardList';

const meta: Meta<typeof CardList> = {
  title: 'components/CardList',
  component: CardList,
};
export default meta;
type Story = StoryObj<typeof CardList>;

export const Default: Story = {
  args: {
    data: mockCardList,
  },
};
