import { useQuery, useMutation } from '@tanstack/react-query';
import { ITransaction, CreateTransactionPayload } from '@/interfaces';
import { ENDPOINTS } from '@/constants';
import { get, post } from '@/services';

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
  return useMutation<ITransaction, Error, CreateTransactionPayload>({
    mutationFn: async (payload: CreateTransactionPayload) => {
      return await post(ENDPOINTS.TRANSACTIONS, payload);
    },
  });
};
