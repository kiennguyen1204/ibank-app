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
  title: 'Salary Payment',
  status: 'Successfully',
  amount: 5000,
  note: 'Monthly salary',
  date: '2025-09-08T05:34:56.123Z',
};

export const Income: Story = {
  args: { ...defaultProps },
};

export const Expense: Story = {
  args: {
    ...defaultProps,
    title: 'Shopping Expense',
    amount: -1200,
    note: 'Grocery shopping',
  },
};

export const Transfer: Story = {
  args: {
    ...defaultProps,
    title: 'Transfer Payment',
    amount: -300,
    note: 'Transfer to John',
  },
};
