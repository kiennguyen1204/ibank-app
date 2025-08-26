import type { Meta, StoryObj } from '@storybook/react';
import TransactionItem, { TransactionItemProps } from './index';

const meta: Meta<typeof TransactionItem> = {
  title: 'components/TransactionItem',
  component: TransactionItem,
};
export default meta;
type Story = StoryObj<typeof TransactionItem>;

const defaultProps: TransactionItemProps = {
  id: '1',
  icon: 'wallet',
  title: 'Salary',
  status: 'Completed',
  amount: 5000,
  color: '#E0E0E0',
  type: 'income',
};

export const Income: Story = {
  args: { ...defaultProps },
};

export const Expense: Story = {
  args: {
    ...defaultProps,
    type: 'expense',
    title: 'Shopping',
    amount: 1200,
    color: '#FFEBEE',
  },
};

export const Pending: Story = {
  args: { ...defaultProps, status: 'Pending', title: 'Transfer', amount: 300 },
};
