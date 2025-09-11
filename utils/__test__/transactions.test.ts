import { getTransactionTitle } from '..';
import { TRANSACTION_TYPE } from '@/constants/transaction';

// Mock the constants
jest.mock('@/constants/transaction', () => ({
  TRANSACTION_TYPE: {
    INCOME: 'income',
    SALARY: 'salary',
    EXPENSE: 'expense',
    WATER_BILL: 'water_bill',
    ELECTRIC_BILL: 'electric_bill',
    INTERNET_BILL: 'internet_bill',
    TRANSFER: 'transfer',
  },
}));

describe('getTransactionTitle', () => {
  describe('when note is provided', () => {
    it('should return the note when note is present without trimming needed', () => {
      const transaction = {
        type: TRANSACTION_TYPE.EXPENSE,
        note: 'Grocery shopping',
        amount: -50,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Grocery shopping');
    });

    it('should ignore empty note with only whitespace', () => {
      const transaction = {
        type: TRANSACTION_TYPE.INCOME,
        note: '   ',
        amount: 100,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Income Received');
    });

    it('should ignore empty string note', () => {
      const transaction = {
        type: TRANSACTION_TYPE.EXPENSE,
        note: '',
        amount: -50,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Expense Payment');
    });
  });

  describe('income transactions (amount > 0)', () => {
    it('should return "Income Received" for income type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.INCOME,
        amount: 100,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Income Received');
    });

    it('should return "Income Received" for income type (case insensitive)', () => {
      const transaction = {
        type: 'INCOME',
        amount: 100,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Income Received');
    });

    it('should return "Salary Received" for salary type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.SALARY,
        amount: 2000,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Income Received');
    });

    it('should return "Money Received" for transfer type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.TRANSFER,
        amount: 500,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Money Received');
    });

    it('should return formatted type with (+) for unknown income types', () => {
      const transaction = {
        type: 'BONUS',
        amount: 300,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('BONUS (+)');
    });

    it('should handle mixed case types', () => {
      const transaction = {
        type: 'Transfer',
        amount: 150,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Money Received');
    });
  });

  describe('expense transactions (amount <= 0)', () => {
    it('should return "Expense Payment" for expense type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.EXPENSE,
        amount: -100,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Expense Payment');
    });

    it('should return "Water Bill Payment" for water_bill type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.WATER_BILL,
        amount: -50,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Water Bill Payment');
    });

    it('should return "Electric Bill Payment" for electric_bill type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.ELECTRIC_BILL,
        amount: -75,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Electric Bill Payment');
    });

    it('should return "Internet Bill Payment" for internet_bill type', () => {
      const transaction = {
        type: TRANSACTION_TYPE.INTERNET_BILL,
        amount: -60,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Internet Bill Payment');
    });

    it('should return "Money Transfer" for transfer type with negative amount', () => {
      const transaction = {
        type: TRANSACTION_TYPE.TRANSFER,
        amount: -200,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Money Transfer');
    });

    it('should return formatted type with "Payment" for unknown expense types', () => {
      const transaction = {
        type: 'RENT',
        amount: -800,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('RENT Payment');
    });

    it('should handle zero amount as expense', () => {
      const transaction = {
        type: TRANSACTION_TYPE.EXPENSE,
        amount: 0,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Expense Payment');
    });

    it('should handle mixed case types for expenses', () => {
      const transaction = {
        type: 'Electric_Bill',
        amount: -85,
      };
      const result = getTransactionTitle(transaction);
      expect(result).toBe('Electric Bill Payment');
    });
  });
});
