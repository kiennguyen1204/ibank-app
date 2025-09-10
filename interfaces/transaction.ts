import { ICard } from './card';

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
  fromCard: ICard;
  toCard: ICard;
  amount: number;
  note: string;
  transactionFee: number;
}
