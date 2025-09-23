import { renderHook, waitFor } from '@/test-utils';

import {
  useCreateCard,
  useGetCardsByUserId,
  useGetCardById,
  useGetCardByCardNumber,
} from '../useCards';
import * as httpRequest from '@/services/http-request';

// Mock the http-request service
jest.mock('@/services/http-request', () => ({
  post: jest.fn(),
  get: jest.fn(),
}));

const mockPost = httpRequest.post as jest.MockedFunction<
  typeof httpRequest.post
>;
const mockGet = httpRequest.get as jest.MockedFunction<typeof httpRequest.get>;

// Mock ENDPOINTS constant
jest.mock('@/constants', () => ({
  ENDPOINTS: {
    CARDS: '/api/cards',
  },
}));

describe('useCards hooks', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('useCreateCard', () => {
    it('should create a card successfully', async () => {
      const mockCard = {
        id: 1,
        cardNumber: '1234567890123456',
        name: 'John Doe',
        userId: 1,
        balance: 1000,
        cardType: 'credit',
      };

      const payload = {
        cardNumber: '1234567890123456',
        name: 'John Doe',
        userId: 1,
        balance: 1000,
        cardType: 'credit',
      };

      mockPost.mockResolvedValue(mockCard);

      const { result } = renderHook(() => useCreateCard());

      const hook = result.current as any;
      const mutateResult = await hook.mutateAsync(payload);

      expect(mutateResult).toEqual(mockCard);
      expect(mockPost).toHaveBeenCalledWith('/api/cards', payload);
    });

    it('should handle create card error', async () => {
      const payload = {
        cardNumber: '1234567890123456',
        name: 'John Doe',
        userId: 1,
        balance: 1000,
        cardType: 'credit',
      };

      const error = new Error('Failed to create card');
      mockPost.mockRejectedValue(error);

      const { result } = renderHook(() => useCreateCard());

      const hook = result.current as any;
      await expect(hook.mutateAsync(payload)).rejects.toThrow(
        'Failed to create card',
      );
      expect(mockPost).toHaveBeenCalledWith('/api/cards', payload);
    });

    it('should have correct mutation initial state', () => {
      const { result } = renderHook(() => useCreateCard());

      const hook = result.current as any;
      expect(hook.isIdle).toBe(true);
      expect(hook.data).toBeUndefined();
      expect(hook.error).toBeNull();
    });
  });

  describe('useGetCardsByUserId', () => {
    it('should fetch cards by user ID successfully', async () => {
      const mockCards = [
        {
          id: 1,
          cardNumber: '1234567890123456',
          name: 'John Doe',
          userId: 1,
          balance: 1000,
          cardType: 'credit',
        },
        {
          id: 2,
          cardNumber: '9876543210987654',
          name: 'Jane Doe',
          userId: 1,
          balance: 500,
          cardType: 'debit',
        },
      ];

      mockGet.mockResolvedValue(mockCards);

      const { result } = renderHook(() => useGetCardsByUserId(1));

      await waitFor(() => {
        const hook = result.current as any;
        expect(hook.isSuccess).toBe(true);
      });

      const hook = result.current as any;
      expect(hook.data).toEqual(mockCards);
      expect(mockGet).toHaveBeenCalledWith('/api/cards?userId=1');
    });

    it('should not fetch when userId is empty', () => {
      const { result } = renderHook(() => useGetCardsByUserId(''));

      const hook = result.current as any;
      expect(hook.isPending).toBe(true);
      expect(hook.fetchStatus).toBe('idle');
      expect(hook.data).toBeUndefined();
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should not fetch when enabled is false', () => {
      const { result } = renderHook(() => useGetCardsByUserId(1, false));

      const hook = result.current as any;
      expect(hook.isPending).toBe(true);
      expect(hook.fetchStatus).toBe('idle');
      expect(hook.data).toBeUndefined();
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should handle fetch cards error', async () => {
      const error = new Error('Failed to fetch cards');
      mockGet.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useGetCardsByUserId(1));

      await waitFor(
        () => {
          const hook = result.current as any;
          expect(hook.isError).toBe(true);
        },
        { timeout: 3000 },
      );

      const hook = result.current as any;
      expect(hook.error).toEqual(error);
      expect(mockGet).toHaveBeenCalledWith('/api/cards?userId=1');
    });
  });

  describe('useGetCardByCardNumber', () => {
    it('should fetch card by card number successfully', async () => {
      const mockCards = [
        {
          id: 1,
          cardNumber: '1234567890123456',
          name: 'John Doe',
          userId: 1,
          balance: 1000,
          cardType: 'credit',
        },
      ];

      mockGet.mockResolvedValue(mockCards);

      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      const cardResult = await hook.mutateAsync('1234567890123456');

      expect(cardResult).toEqual(mockCards[0]);
      expect(mockGet).toHaveBeenCalledWith(
        '/api/cards?cardNumber=1234567890123456',
      );
    });

    it('should return undefined when no card number provided', async () => {
      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      const cardResult = await hook.mutateAsync('');

      expect(cardResult).toBeUndefined();
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should handle fetch card by number error', async () => {
      const error = new Error('Failed to fetch card');
      mockGet.mockRejectedValue(error);

      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      await expect(hook.mutateAsync('1234567890123456')).rejects.toThrow(
        'Failed to fetch card',
      );
      expect(mockGet).toHaveBeenCalledWith(
        '/api/cards?cardNumber=1234567890123456',
      );
    });

    it('should return first card when multiple cards found', async () => {
      const mockCards = [
        {
          id: 1,
          cardNumber: '1234567890123456',
          name: 'John Doe',
          userId: 1,
          balance: 1000,
          cardType: 'credit',
        },
        {
          id: 2,
          cardNumber: '1234567890123456',
          name: 'Jane Doe',
          userId: 2,
          balance: 500,
          cardType: 'debit',
        },
      ];

      mockGet.mockResolvedValue(mockCards);

      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      const cardResult = await hook.mutateAsync('1234567890123456');

      expect(cardResult).toEqual(mockCards[0]);
    });

    it('should handle empty response array', async () => {
      mockGet.mockResolvedValue([]);

      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      const cardResult = await hook.mutateAsync('1234567890123456');

      expect(cardResult).toBeUndefined();
    });

    it('should have correct mutation initial state', () => {
      const { result } = renderHook(() => useGetCardByCardNumber());

      const hook = result.current as any;
      expect(hook.isIdle).toBe(true);
      expect(hook.data).toBeUndefined();
      expect(hook.error).toBeNull();
    });
  });

  describe('useGetCardById', () => {
    it('should fetch card by id successfully', async () => {
      const mockCard = {
        id: 1,
        cardNumber: '1234567890123456',
        name: 'John Doe',
        userId: 1,
        balance: 1000,
        cardType: 'credit',
      };

      mockGet.mockResolvedValue(mockCard);

      const { result } = renderHook(() => useGetCardById('1'));

      await waitFor(() => {
        const hook = result.current as any;
        expect(hook.isSuccess).toBe(true);
      });

      const hook = result.current as any;
      expect(hook.data).toEqual(mockCard);
      expect(mockGet).toHaveBeenCalledWith('/api/cards/1');
    });

    it('should not fetch when id is empty', async () => {
      const { result } = renderHook(() => useGetCardById(''));

      await waitFor(() => {
        expect((result.current as any).isPending).toBe(true);
      });
      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should not fetch when enabled is false', async () => {
      const { result } = renderHook(() => useGetCardById('1', false));

      await waitFor(() => {
        expect((result.current as any).isPending).toBe(true);
      });
      expect(mockGet).not.toHaveBeenCalled();
    });
  });
});
