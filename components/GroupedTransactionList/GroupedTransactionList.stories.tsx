import type { Meta, StoryObj } from '@storybook/react';
import GroupedTransactionList from './index';
import { GroupedTransaction } from '@/utils';
import { ITransaction } from '@/interfaces';

const meta: Meta<typeof GroupedTransactionList> = {
  title: 'components/GroupedTransactionList',
  component: GroupedTransactionList,
};

export default meta;
type Story = StoryObj<typeof GroupedTransactionList>;

const mockTransactions: ITransaction[] = [
  {
    id: 1,
    cardId: 1,
    amount: 150.0,
    type: 'income',
    status: 'completed',
    note: 'Salary payment',
    date: new Date().toISOString(),
  },
  {
    id: 2,
    cardId: 1,
    amount: -25.5,
    type: 'expense',
    status: 'completed',
    note: 'Coffee shop',
    date: new Date().toISOString(),
  },
  {
    id: 3,
    cardId: 1,
    amount: -120.0,
    type: 'expense',
    status: 'completed',
    note: 'Grocery shopping',
    date: new Date().toISOString(),
  },
  {
    id: 4,
    cardId: 1,
    amount: 500.0,
    type: 'income',
    status: 'pending',
    note: 'Freelance project',
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
  },
  {
    id: 5,
    cardId: 1,
    amount: -75.25,
    type: 'expense',
    status: 'completed',
    note: 'Gas station',
    date: new Date(Date.now() - 86400000).toISOString(), // Yesterday
  },
  {
    id: 6,
    cardId: 1,
    amount: -200.0,
    type: 'expense',
    status: 'failed',
    note: 'Online purchase',
    date: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
  },
];

const mockGroupedData: GroupedTransaction[] = [
  {
    date: new Date().toDateString(),
    label: 'Today',
    transactions: mockTransactions.slice(0, 3),
  },
  {
    date: new Date(Date.now() - 86400000).toDateString(),
    label: 'Yesterday',
    transactions: mockTransactions.slice(3, 5),
  },
  {
    date: new Date(Date.now() - 172800000).toDateString(),
    label: '2 days ago',
    transactions: mockTransactions.slice(5, 6),
  },
];

export const Default: Story = {
  args: {
    groupedData: mockGroupedData,
  },
};

export const SingleGroup: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: mockTransactions.slice(0, 3),
      },
    ],
  },
};

export const MultipleGroups: Story = {
  args: {
    groupedData: mockGroupedData,
  },
};

export const IncomeOnly: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: mockTransactions.filter(t => t.amount > 0),
      },
    ],
  },
};

export const ExpenseOnly: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: mockTransactions.filter(t => t.amount < 0),
      },
    ],
  },
};

export const MixedStatuses: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 150.0,
            type: 'income',
            status: 'completed',
            note: 'Salary payment',
            date: new Date().toISOString(),
          },
          {
            id: 2,
            cardId: 1,
            amount: -25.5,
            type: 'expense',
            status: 'pending',
            note: 'Pending transaction',
            date: new Date().toISOString(),
          },
          {
            id: 3,
            cardId: 1,
            amount: -120.0,
            type: 'expense',
            status: 'failed',
            note: 'Failed transaction',
            date: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export const LargeAmounts: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 10000.0,
            type: 'income',
            status: 'completed',
            note: 'Large deposit',
            date: new Date().toISOString(),
          },
          {
            id: 2,
            cardId: 1,
            amount: -5000.5,
            type: 'expense',
            status: 'completed',
            note: 'Large purchase',
            date: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export const SmallAmounts: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 0.5,
            type: 'income',
            status: 'completed',
            note: 'Small change',
            date: new Date().toISOString(),
          },
          {
            id: 2,
            cardId: 1,
            amount: -1.25,
            type: 'expense',
            status: 'completed',
            note: 'Coffee',
            date: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export const LongNotes: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 250.0,
            type: 'income',
            status: 'completed',
            note: 'This is a very long transaction note that should wrap to multiple lines and test how the component handles longer text content',
            date: new Date().toISOString(),
          },
          {
            id: 2,
            cardId: 1,
            amount: -89.99,
            type: 'expense',
            status: 'completed',
            note: 'Another long note that contains detailed information about this particular transaction and its purpose',
            date: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export const EmptyNotes: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 100.0,
            type: 'income',
            status: 'completed',
            date: new Date().toISOString(),
          },
          {
            id: 2,
            cardId: 1,
            amount: -50.0,
            type: 'expense',
            status: 'completed',
            date: new Date().toISOString(),
          },
        ],
      },
    ],
  },
};

export const ManyTransactions: Story = {
  args: {
    groupedData: [
      {
        date: new Date().toDateString(),
        label: 'Today',
        transactions: Array.from({ length: 20 }, (_, index) => ({
          id: index + 1,
          cardId: 1,
          amount: index % 2 === 0 ? 50.0 : -25.0,
          type: index % 2 === 0 ? 'income' : 'expense',
          status: 'completed',
          note: `Transaction ${index + 1}`,
          date: new Date().toISOString(),
        })),
      },
    ],
  },
};

export const DateRange: Story = {
  args: {
    groupedData: [
      {
        date: new Date(Date.now() - 604800000).toDateString(), // 7 days ago
        label: 'Last Week',
        transactions: [
          {
            id: 1,
            cardId: 1,
            amount: 300.0,
            type: 'income',
            status: 'completed',
            note: 'Weekly payment',
            date: new Date(Date.now() - 604800000).toISOString(),
          },
        ],
      },
      {
        date: new Date(Date.now() - 2592000000).toDateString(), // 30 days ago
        label: 'Last Month',
        transactions: [
          {
            id: 2,
            cardId: 1,
            amount: -150.0,
            type: 'expense',
            status: 'completed',
            note: 'Monthly bill',
            date: new Date(Date.now() - 2592000000).toISOString(),
          },
        ],
      },
    ],
  },
};
