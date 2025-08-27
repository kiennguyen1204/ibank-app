import type { Meta, StoryObj } from '@storybook/react';
import VirtualCard, { VirtualCardProps } from '.';

const meta: Meta<typeof VirtualCard> = {
  title: 'components/VirtualCard',
  component: VirtualCard,
};
export default meta;
type Story = StoryObj<typeof VirtualCard>;

const defaultProps: VirtualCardProps = {
  data: {
    id: 1,
    cardType: 'Visa',
    cardNumber: '1234 5678 9012 3456',
    name: 'John Doe',
    balance: '$5,000.00',
  },
};

export const Default: Story = {
  args: { ...defaultProps },
};

export const Balance: Story = {
  args: {
    ...defaultProps,
    data: {
      ...defaultProps.data,
      balance: '$10,000.00',
    },
  },
};

export const WithCustomCardType: Story = {
  args: {
    ...defaultProps,
    data: {
      ...defaultProps.data,
      cardType: 'MasterCard',
    },
  },
};
