export interface ICard {
  id: number;
  name: string;
  cardType: string;
  cardNumber: string;
  balance: number;
  userId: number;
}

export type CreateCardPayload = Omit<ICard, 'id'>;
