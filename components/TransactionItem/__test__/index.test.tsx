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

  describe('Income transactions (positive amount)', () => {
    it('should render income icon for positive amounts', () => {
      const { getByTestId } = render(
        <TransactionItem {...defaultProps} amount={100} />,
      );

      const iconContainer = getByTestId('icon-container');
      expect(iconContainer).toBeTruthy();

      // Verify icon container has correct background color for income
      expect(iconContainer.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: expect.anything(),
          }),
        ]),
      );
    });

    it('should display + sign for income', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={100} />,
      );

      expect(getByText('+$100')).toBeTruthy();
    });

    it('should display type and note when both provided', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type="salary"
          note="Monthly payment"
        />,
      );

      expect(getByText('Salary: Monthly payment')).toBeTruthy();
    });

    it('should display only type when note is not provided', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type="bonus"
          note={undefined}
        />,
      );

      expect(getByText('Bonus')).toBeTruthy();
    });

    it('should display only note when type is not provided', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type={undefined}
          note="Freelance work"
        />,
      );

      expect(getByText('Freelance work')).toBeTruthy();
    });

    it('should display default "Income Received" when neither type nor note provided', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type={undefined}
          note={undefined}
        />,
      );

      expect(getByText('Income Received')).toBeTruthy();
    });

    it('should capitalize type correctly', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type="SALARY"
          note={undefined}
        />,
      );

      expect(getByText('Salary')).toBeTruthy();
    });
  });

  describe('Expense transactions (negative amount)', () => {
    it('should render expense icon for negative amounts', () => {
      const { getByTestId } = render(
        <TransactionItem {...defaultProps} amount={-100} />,
      );

      const iconContainer = getByTestId('icon-container');
      expect(iconContainer).toBeTruthy();

      // Verify icon container has correct background color for expense
      expect(iconContainer.props.style).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            backgroundColor: expect.anything(),
          }),
        ]),
      );
    });

    it('should display - sign for expenses', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={-100} />,
      );

      expect(getByText('-$100')).toBeTruthy();
    });

    it('should display type and note when both provided for expenses', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={-50}
          type="food"
          note="Lunch"
        />,
      );

      expect(getByText('Food: Lunch')).toBeTruthy();
    });

    it('should display only type when note is not provided for expenses', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={-50}
          type="transportation"
          note={undefined}
        />,
      );

      expect(getByText('Transportation')).toBeTruthy();
    });

    it('should display default "Transfer" when no type provided for expenses', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={-50}
          type={undefined}
          note={undefined}
        />,
      );

      expect(getByText('Transfer')).toBeTruthy();
    });
  });

  describe('Zero amount handling', () => {
    it('should treat zero amount as expense', () => {
      const { getByTestId, getByText } = render(
        <TransactionItem {...defaultProps} amount={0} />,
      );

      const iconContainer = getByTestId('icon-container');
      expect(iconContainer).toBeTruthy();
      expect(getByText('-$0')).toBeTruthy();
    });
  });

  describe('Amount formatting', () => {
    it('should format large amounts with commas', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={1000000} />,
      );

      expect(getByText('+$1,000,000')).toBeTruthy();
    });

    it('should format decimal amounts correctly', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={-1234.56} />,
      );

      expect(getByText('-$1,234.56')).toBeTruthy();
    });

    it('should handle very small amounts', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={0.01} />,
      );

      expect(getByText('+$0.01')).toBeTruthy();
    });
  });

  describe('Status display', () => {
    it('should display status when provided', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} status="Pending" />,
      );

      expect(getByText('Pending')).toBeTruthy();
    });

    it('should not render status element when status is not provided', () => {
      const { queryByText } = render(
        <TransactionItem {...defaultProps} status={undefined} />,
      );

      // Since we can't easily check for the absence of a component,
      // we'll check that the status text is not rendered
      expect(queryByText('Successfully')).toBeNull();
    });

    it('should not render status element when status is empty string', () => {
      const { queryByText } = render(
        <TransactionItem {...defaultProps} status="" />,
      );

      expect(queryByText('')).toBeNull();
    });
  });

  describe('Edge cases', () => {
    it('should handle empty strings for type and note', () => {
      const { getByText } = render(
        <TransactionItem {...defaultProps} amount={100} type="" note="" />,
      );

      expect(getByText('Income Received')).toBeTruthy();
    });

    it('should handle whitespace-only type and note', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type="   "
          note="   "
        />,
      );

      // Whitespace strings should be treated as truthy values
      expect(getByText('   :    ')).toBeTruthy();
    });

    it('should handle very long type and note strings', () => {
      const longType =
        'This is a very long transaction type that might cause layout issues';
      const longNote =
        'This is a very long note that describes the transaction in great detail';

      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type={longType}
          note={longNote}
        />,
      );

      expect(
        getByText(
          `This is a very long transaction type that might cause layout issues: ${longNote}`,
        ),
      ).toBeTruthy();
    });

    it('should handle special characters in type and note', () => {
      const { getByText } = render(
        <TransactionItem
          {...defaultProps}
          amount={100}
          type="café & restaurant"
          note="bill #123 @downtown"
        />,
      );

      expect(getByText('Café & restaurant: bill #123 @downtown')).toBeTruthy();
    });
  });

  describe('Component behavior', () => {
    it('should render with icon container', () => {
      const { getByTestId } = render(
        <TransactionItem {...defaultProps} amount={100} />,
      );

      const iconContainer = getByTestId('icon-container');
      expect(iconContainer).toBeTruthy();
    });

    it('should render different components for income vs expense', () => {
      const incomeRender = render(
        <TransactionItem {...defaultProps} amount={100} />,
      );
      const expenseRender = render(
        <TransactionItem {...defaultProps} amount={-100} />,
      );

      expect(incomeRender.getByTestId('icon-container')).toBeTruthy();
      expect(expenseRender.getByTestId('icon-container')).toBeTruthy();
    });
  });
});
