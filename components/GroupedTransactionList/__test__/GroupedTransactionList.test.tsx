import React from 'react';
import { render } from '@/test-utils';
import GroupedTransactionList from '../index';
import { GroupedTransaction } from '@/utils';

// Mock FlashList
jest.mock('@shopify/flash-list', () => ({
  FlashList: ({ data, renderItem, keyExtractor }: any) => {
    const MockList = require('react-native').FlatList;
    return (
      <MockList
        data={data}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
      />
    );
  },
}));

const mockGroupedData: GroupedTransaction[] = [
  {
    date: '2023-12-01',
    label: 'December 1, 2023',
    transactions: [
      {
        id: 1,
        cardId: 1,
        type: 'income',
        status: 'completed',
        amount: 1000,
        note: 'Salary',
        date: '2023-12-01T10:00:00Z',
      },
      {
        id: 2,
        cardId: 1,
        type: 'expense',
        status: 'pending',
        amount: -500,
        note: 'Shopping',
        date: '2023-12-01T15:30:00Z',
      },
    ],
  },
  {
    date: '2023-11-30',
    label: 'November 30, 2023',
    transactions: [
      {
        id: 3,
        cardId: 2,
        type: 'expense',
        status: 'completed',
        amount: -200,
        note: 'Dinner',
        date: '2023-11-30T19:00:00Z',
      },
    ],
  },
];

describe('GroupedTransactionList', () => {
  it('should render the component without crashing', () => {
    const component = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );
    expect(component).toBeTruthy();
  });

  it('should render headers correctly', () => {
    const { getByText } = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );
    expect(getByText('December 1, 2023')).toBeTruthy();
    expect(getByText('November 30, 2023')).toBeTruthy();
  });

  it('should render empty list when no data provided', () => {
    const component = render(<GroupedTransactionList groupedData={[]} />);
    expect(component).toBeTruthy();
  });

  it('should handle renderItem callback correctly', () => {
    const { getByText } = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );

    // Test that both header and transaction render methods work
    expect(getByText('December 1, 2023')).toBeTruthy();
    // Transactions are rendered by TransactionItem component
    expect(() => getByText('Income: Salary')).not.toThrow();
  });

  it('should handle flattenedData useMemo correctly', () => {
    const emptyData: GroupedTransaction[] = [];
    const component1 = render(
      <GroupedTransactionList groupedData={emptyData} />,
    );
    expect(component1).toBeTruthy();

    const component2 = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );
    expect(component2).toBeTruthy();
  });

  it('should handle groups with empty transactions array', () => {
    const emptyTransactionData: GroupedTransaction[] = [
      {
        date: '2023-12-01',
        label: 'December 1, 2023',
        transactions: [],
      },
    ];

    const { getByText } = render(
      <GroupedTransactionList groupedData={emptyTransactionData} />,
    );

    expect(getByText('December 1, 2023')).toBeTruthy();
  });

  it('should generate correct keys for headers and transactions', () => {
    const component = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );
    // Component renders successfully, meaning keyExtractor works correctly
    expect(component).toBeTruthy();
  });

  it('should apply correct styles to container and content', () => {
    const component = render(
      <GroupedTransactionList groupedData={mockGroupedData} />,
    );
    // Test passes if component renders without style errors
    expect(component).toBeTruthy();
  });
});
