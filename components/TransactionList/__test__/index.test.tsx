import { render, screen } from '@testing-library/react-native';
import TransactionList from '../index';
import transactions from '@/mocks/mockTransactions';
import { TransactionItemProps } from '@/components/TransactionItem';

// Mock FlashList to render items immediately
jest.mock('@shopify/flash-list', () => {
  const { FlatList } = require('react-native');
  return {
    FlashList: FlatList,
  };
});

// Mock the TransactionItem component to make testing easier
jest.mock('@/components/TransactionItem', () => {
  const { View, Text } = require('react-native');
  return function MockTransactionItem(props: any) {
    return (
      <View testID={`transaction-item-${props.id}`}>
        <Text>{props.title}</Text>
        <Text>{props.status}</Text>
        <Text>{props.amount.toString()}</Text>
      </View>
    );
  };
});

describe('TransactionList', () => {
  it('renders all transaction items', () => {
    const container = render(<TransactionList data={transactions} />);
    expect(container).toMatchSnapshot();
  });

  it('renders separator components between items', () => {
    render(<TransactionList data={transactions} />);

    // Check that separators are rendered (there should be n-1 separators for n items)
    const separators = screen.getAllByTestId('transaction-separator');
    expect(separators).toHaveLength(transactions.length - 1);
  });

  it('renders TransactionItem for each data item', () => {
    const mockData: TransactionItemProps[] = [
      {
        id: '1',
        icon: 'wallet',
        title: 'Test Transaction 1',
        status: 'Successfully',
        amount: 100,
        color: '#FF5A5F',
        type: 'income',
      },
      {
        id: '2',
        icon: 'wallet',
        title: 'Test Transaction 2',
        status: 'Successfully',
        amount: 200,
        color: '#2196F3',
        type: 'expense',
      },
    ];

    render(<TransactionList data={mockData} />);

    // Check that each transaction item is rendered
    mockData.forEach(item => {
      expect(screen.getByTestId(`transaction-item-${item.id}`)).toBeTruthy();
    });
  });

  it('uses item id as key when available', () => {
    const mockData: TransactionItemProps[] = [
      {
        id: 'unique-id-1',
        icon: 'wallet',
        title: 'Transaction 1',
        status: 'Successfully',
        amount: 100,
        color: '#FF5A5F',
        type: 'income',
      },
      {
        id: 'unique-id-2',
        icon: 'wallet',
        title: 'Transaction 2',
        status: 'Successfully',
        amount: 200,
        color: '#2196F3',
        type: 'expense',
      },
    ];

    const { UNSAFE_getByType } = render(<TransactionList data={mockData} />);
    const flashList = UNSAFE_getByType(require('react-native').FlatList);

    // Test keyExtractor function directly
    const keyExtractor = flashList.props.keyExtractor;
    expect(keyExtractor(mockData[0], 0)).toBe('unique-id-1');
    expect(keyExtractor(mockData[1], 1)).toBe('unique-id-2');
  });

  it('uses index as key when item id is not available', () => {
    // Create mock data without id property (simulating data that might not have id)
    const mockDataWithoutIds = [
      {
        icon: 'wallet',
        title: 'Transaction without ID 1',
        status: 'Successfully',
        amount: 100,
        color: '#FF5A5F',
        type: 'income' as const,
      },
      {
        icon: 'wallet',
        title: 'Transaction without ID 2',
        status: 'Successfully',
        amount: 200,
        color: '#2196F3',
        type: 'expense' as const,
      },
    ];

    const { UNSAFE_getByType } = render(
      <TransactionList data={mockDataWithoutIds as any} />,
    );
    const flashList = UNSAFE_getByType(require('react-native').FlatList);

    // Test keyExtractor function directly
    const keyExtractor = flashList.props.keyExtractor;
    expect(keyExtractor(mockDataWithoutIds[0], 0)).toBe('0');
    expect(keyExtractor(mockDataWithoutIds[1], 1)).toBe('1');
  });

  it('handles mixed data with and without ids for keyExtractor', () => {
    const mixedData = [
      {
        id: 'has-id',
        icon: 'wallet',
        title: 'Transaction with ID',
        status: 'Successfully',
        amount: 100,
        color: '#FF5A5F',
        type: 'income' as const,
      },
      {
        icon: 'wallet',
        title: 'Transaction without ID',
        status: 'Successfully',
        amount: 200,
        color: '#2196F3',
        type: 'expense' as const,
      },
    ];

    const { UNSAFE_getByType } = render(
      <TransactionList data={mixedData as any} />,
    );
    const flashList = UNSAFE_getByType(require('react-native').FlatList);

    const keyExtractor = flashList.props.keyExtractor;
    expect(keyExtractor(mixedData[0], 0)).toBe('has-id');
    expect(keyExtractor(mixedData[1], 1)).toBe('1');
  });

  it('passes correct props to renderItem function', () => {
    const mockData: TransactionItemProps[] = [
      {
        id: '1',
        icon: 'wallet',
        title: 'Test Transaction',
        status: 'Successfully',
        amount: 100,
        color: '#FF5A5F',
        type: 'income',
      },
    ];

    render(<TransactionList data={mockData} />);

    // Verify that the TransactionItem receives the correct props
    expect(screen.getByTestId('transaction-item-1')).toBeTruthy();
    expect(screen.getByText('Test Transaction')).toBeTruthy();
    expect(screen.getByText('Successfully')).toBeTruthy();
    expect(screen.getByText('100')).toBeTruthy();
  });

  it('renders empty list when data is empty', () => {
    const { UNSAFE_getByType } = render(<TransactionList data={[]} />);
    const flashList = UNSAFE_getByType(require('react-native').FlatList);

    expect(flashList.props.data).toEqual([]);
  });
});
