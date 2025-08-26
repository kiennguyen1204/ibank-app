import React from 'react';
import { render } from '@testing-library/react-native';
import TransactionItem, { TransactionItemProps } from '../index';

describe('TransactionItem', () => {
  const defaultProps: TransactionItemProps = {
    id: '1',
    icon: 'wallet',
    title: 'Salary',
    status: 'Completed',
    amount: 5000,
    color: '#E0E0E0',
    type: 'income',
  };

  it('renders correctly with image and store name', () => {
    const container = render(<TransactionItem {...defaultProps} />);
    expect(container).toMatchSnapshot();
  });
});
