export interface ITransaction {
  id: number;
  cardId: number;
  amount: number;
  type: string;
  status?: string;
  note?: string;
  date: string;
}

export type TransactionType = 'income' | 'expense';

export interface CreateTransactionPayload {
  cardId: number;
  amount: number;
  type: TransactionType;
  note?: string;
}
