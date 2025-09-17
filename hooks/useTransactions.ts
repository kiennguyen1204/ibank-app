import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

// Interfaces
import { ITransaction, CreateTransactionPayload } from '@/interfaces';

// Constants
import { ENDPOINTS, TRANSACTION_TYPE } from '@/constants';

// Services
import { get, patch, post } from '@/services';
import { useAuthStore } from '@/stores';

export const useGetTransactions = () => {
  return useQuery({
    queryKey: [ENDPOINTS.TRANSACTIONS],
    queryFn: async (): Promise<ITransaction[]> => {
      return await get(ENDPOINTS.TRANSACTIONS);
    },
    staleTime: 5 * 60 * 1000,
  });
};

export const useGetTransactionsByCardId = (cardId: number) => {
  return useQuery({
    queryKey: [ENDPOINTS.TRANSACTIONS, cardId],
    queryFn: async (): Promise<ITransaction[]> => {
      return await get(`${ENDPOINTS.TRANSACTIONS}?cardId=${cardId}`);
    },
    staleTime: 5 * 60 * 1000,
    enabled: !!cardId,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();

  const [userId] = useAuthStore(state => [state.userId]);

  return useMutation<void, Error, CreateTransactionPayload>({
    mutationFn: async ({ fromCard, toCard, amount, note, transactionFee }) => {
      const now = new Date().toISOString();

      const { balance: fromBalance, id: idFromCard } = fromCard;
      const { balance: toBalance, id: idToCard } = toCard;

      const fromCardPayload = {
        balance: fromBalance - amount - transactionFee,
      };

      const toCardPayload = {
        balance: toBalance + amount,
      };

      const fromTransaction = {
        cardId: idFromCard,
        status: 'successfully',
        amount: -amount - transactionFee,
        type: TRANSACTION_TYPE.TRANSFER,
        date: now,
        note,
      };

      const toTransaction = {
        cardId: idToCard,
        amount,
        type: TRANSACTION_TYPE.INCOME,
        date: now,
        note,
      };

      await post(ENDPOINTS.TRANSACTIONS, fromTransaction);
      await post(ENDPOINTS.TRANSACTIONS, toTransaction);

      await patch(`${ENDPOINTS.CARDS}/${idFromCard}`, fromCardPayload);
      await patch(`${ENDPOINTS.CARDS}/${idToCard}`, toCardPayload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [ENDPOINTS.CARDS, userId] });
      queryClient.invalidateQueries({
        queryKey: [ENDPOINTS.TRANSACTIONS],
      });
    },
  });
};
