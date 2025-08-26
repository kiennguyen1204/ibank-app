import type { Meta, StoryObj } from '@storybook/react';
import TransactionList from './index';
import transactions from '@/mocks/mockTransactions';

const meta: Meta<typeof TransactionList> = {
  title: 'components/TransactionList',
  component: TransactionList,
};
export default meta;
type Story = StoryObj<typeof TransactionList>;

export const Default: Story = {
  args: { data: transactions },
};
