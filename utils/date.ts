import { ITransaction } from '@/interfaces';

export const getDateLabel = (date: string): string => {
  const transactionDate = new Date(date);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const resetTime = (date: Date) => {
    date.setHours(0, 0, 0, 0);
    return date;
  };

  const transactionDateOnly = resetTime(new Date(transactionDate));
  const todayOnly = resetTime(new Date(today));
  const yesterdayOnly = resetTime(new Date(yesterday));

  if (transactionDateOnly.getTime() === todayOnly.getTime()) {
    return 'Today';
  } else if (transactionDateOnly.getTime() === yesterdayOnly.getTime()) {
    return 'Yesterday';
  } else {
    return formatTransactionDate(date);
  }
};

export const formatTransactionDate = (date: string): string => {
  const transactionDate = new Date(date);
  return transactionDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export interface GroupedTransaction {
  date: string;
  label: string;
  transactions: ITransaction[];
}

export const groupTransactionsByDate = (
  transactions: ITransaction[],
): GroupedTransaction[] => {
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const grouped = sortedTransactions.reduce(
    (acc, transaction) => {
      const dateKey = new Date(transaction.date).toDateString();

      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(transaction);

      return acc;
    },
    {} as Record<string, ITransaction[]>,
  );

  return Object.entries(grouped).map(([dateKey, transactions]) => ({
    date: dateKey,
    label: getDateLabel(transactions[0].date),
    transactions: transactions,
  }));
};
