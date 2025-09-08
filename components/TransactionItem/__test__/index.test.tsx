import React from 'react';
import { render } from '@testing-library/react-native';
import TransactionItem, { TransactionItemProps } from '../index';

describe('TransactionItem', () => {
  const defaultProps: TransactionItemProps = {
    id: '1',
    title: 'Salary',
    status: 'Successfully',
    amount: 5000,
    note: 'Monthly salary',
    date: '2025-09-08T05:34:56.123Z',
  };

  it('renders correctly with transaction data', () => {
    const container = render(<TransactionItem {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });
});
