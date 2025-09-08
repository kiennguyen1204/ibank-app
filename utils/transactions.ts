import { TRANSACTION_TYPE } from '@/constants/transaction';

export const getTransactionTitle = (transaction: {
  type: string;
  note?: string;
  amount: number;
}) => {
  if (transaction.note && transaction.note.trim()) {
    return transaction.note;
  }

  const isIncome = transaction.amount > 0;

  if (isIncome) {
    switch (transaction.type.toLowerCase()) {
      case TRANSACTION_TYPE.INCOME:
      case TRANSACTION_TYPE.SALARY:
        return 'Income Received';
      case TRANSACTION_TYPE.TRANSFER:
        return 'Money Received';
      default:
        return `${transaction.type} (+)`;
    }
  } else {
    switch (transaction.type.toLowerCase()) {
      case TRANSACTION_TYPE.EXPENSE:
        return 'Expense Payment';
      case TRANSACTION_TYPE.WATER_BILL:
        return 'Water Bill Payment';
      case TRANSACTION_TYPE.ELECTRIC_BILL:
        return 'Electric Bill Payment';
      case TRANSACTION_TYPE.INTERNET_BILL:
        return 'Internet Bill Payment';
      case TRANSACTION_TYPE.TRANSFER:
        return 'Money Transfer';
      default:
        return `${transaction.type} Payment`;
    }
  }
};
