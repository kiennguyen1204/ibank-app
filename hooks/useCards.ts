import { useMutation, useQuery } from '@tanstack/react-query';

// Constants
import { ENDPOINTS } from '@/constants';

// Interfaces
import { ICard, CreateCardPayload } from '@/interfaces';

// Services
import { post, get } from '@/services/http-request';

// Create a new card
export const useCreateCard = () => {
  return useMutation<ICard, Error, CreateCardPayload>({
    mutationFn: async (payload: CreateCardPayload) => {
      return await post(ENDPOINTS.CARDS, payload);
    },
  });
};

export const useGetCardsByUserId = (
  userId: string | number,
  enabled: boolean = true,
) => {
  return useQuery<ICard[], Error>({
    queryKey: [ENDPOINTS.CARDS, userId],
    queryFn: async () => {
      return await get(`${ENDPOINTS.CARDS}?userId=${userId}`);
    },
    enabled: enabled && !!userId,
  });
};

export const useGetCardById = (id: string, enabled: boolean = true) => {
  return useQuery<ICard, Error>({
    queryKey: [ENDPOINTS.CARDS, id],
    queryFn: async () => {
      return await get<ICard>(`${ENDPOINTS.CARDS}/${id}`);
    },
    enabled: enabled && !!id,
  });
};

export const useGetCardByCardNumber = () => {
  return useMutation({
    mutationFn: async (cardNumber: string) => {
      if (!cardNumber) return;

      const data = await get<ICard[]>(
        `${ENDPOINTS.CARDS}?cardNumber=${cardNumber}`,
      );

      return data[0];
    },
  });
};
