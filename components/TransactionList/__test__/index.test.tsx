import { render } from '@testing-library/react-native';
import TransactionList from '../index';
import transactions from '@/mocks/mockTransactions';

describe('TransactionList', () => {
  it('renders all transaction items', () => {
    const container = render(<TransactionList data={transactions} />);
    expect(container).toMatchSnapshot();
  });
});
