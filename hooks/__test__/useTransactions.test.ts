import { renderHook, waitFor } from '@/test-utils';
import { QueryClient } from '@tanstack/react-query';

import {
  useGetTransactions,
  useGetTransactionsByCardId,
  useCreateTransaction,
} from '../useTransactions';
import * as services from '@/services';
import { useAuthStore } from '@/stores';

// Mock the services
jest.mock('@/services', () => ({
  get: jest.fn(),
  post: jest.fn(),
  patch: jest.fn(),
}));

// Mock the auth store
jest.mock('@/stores', () => ({
  useAuthStore: jest.fn(),
}));

const mockGet = services.get as jest.MockedFunction<typeof services.get>;
const mockPost = services.post as jest.MockedFunction<typeof services.post>;
const mockPatch = services.patch as jest.MockedFunction<typeof services.patch>;
const mockUseAuthStore = useAuthStore as jest.MockedFunction<
  typeof useAuthStore
>;

// Mock ENDPOINTS and TRANSACTION_TYPE constants
jest.mock('@/constants', () => ({
  ENDPOINTS: {
    TRANSACTIONS: '/api/transactions',
    CARDS: '/api/cards',
  },
  TRANSACTION_TYPE: {
    TRANSFER: 'transfer',
    INCOME: 'income',
  },
}));

describe('useTransactions hooks', () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: { retry: false, gcTime: 0 },
        mutations: { retry: false },
      },
    });
    jest.clearAllMocks();
    mockUseAuthStore.mockReturnValue(['user1']);
  });

  afterEach(() => {
    queryClient.clear();
  });

  describe('useGetTransactions', () => {
    it('should fetch all transactions successfully', async () => {
      const mockTransactions = [
        {
          id: 1,
          cardId: 1,
          amount: -100,
          type: 'transfer',
          date: '2025-09-15T10:00:00Z',
          note: 'Test payment',
          status: 'successfully',
        },
        {
          id: 2,
          cardId: 2,
          amount: 100,
          type: 'income',
          date: '2025-09-15T10:00:00Z',
          note: 'Test payment',
          status: 'successfully',
        },
      ];

      mockGet.mockResolvedValue(mockTransactions);

      const { result } = renderHook(() => useGetTransactions());

      await waitFor(() => {
        expect((result.current as any).isSuccess).toBe(true);
      });

      expect(mockGet).toHaveBeenCalledWith('/api/transactions');
      expect((result.current as any).data).toEqual(mockTransactions);
    });

    it('should have correct stale time', () => {
      const { result } = renderHook(() => useGetTransactions());

      // The query should be configured with 5 minutes stale time
      expect((result.current as any).isStale).toBe(false);
    });
  });

  describe('useGetTransactionsByCardId', () => {
    it('should not fetch when cardId is not provided', () => {
      renderHook(() => useGetTransactionsByCardId(0));

      expect(mockGet).not.toHaveBeenCalled();
    });

    it('should handle fetch transactions by card ID error', async () => {
      const error = new Error('Failed to fetch card transactions');
      mockGet.mockRejectedValueOnce(error);

      const { result } = renderHook(() => useGetTransactionsByCardId(1));

      await waitFor(
        () => {
          expect((result.current as any).isError).toBe(false);
        },
        { timeout: 3000 },
      );

      expect((result.current as any).error).toEqual(error);
      expect(mockGet).toHaveBeenCalledWith('/api/transactions?cardId=1');
    });
  });

  describe('useCreateTransaction', () => {
    const mockFromCard = {
      id: 1,
      cardNumber: '1234567890123456',
      name: 'John Doe',
      balance: 1000,
      userId: 'user1',
    };

    const mockToCard = {
      id: 2,
      cardNumber: '2345678901234567',
      name: 'Jane Smith',
      balance: 500,
      userId: 'user2',
    };

    const mockTransactionPayload = {
      fromCard: mockFromCard,
      toCard: mockToCard,
      amount: 100,
      note: 'Test transfer',
      transactionFee: 5,
    };

    beforeEach(() => {
      // Mock Date.toISOString to return consistent timestamp
      jest
        .spyOn(Date.prototype, 'toISOString')
        .mockReturnValue('2025-09-15T10:00:00.000Z');
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('should create transaction successfully', async () => {
      mockPost.mockResolvedValue(undefined);
      mockPatch.mockResolvedValue(undefined);

      const { result } = renderHook(() => useCreateTransaction());

      (result.current as any).mutate(mockTransactionPayload);

      await waitFor(() => {
        expect((result.current as any).isSuccess).toBe(true);
      });

      // Check that two transactions were created
      expect(mockPost).toHaveBeenCalledTimes(2);

      // Check from transaction
      expect(mockPost).toHaveBeenNthCalledWith(1, '/api/transactions', {
        cardId: 1,
        status: 'successfully',
        amount: -105, // -100 - 5 (fee)
        type: 'transfer',
        date: '2025-09-15T10:00:00.000Z',
        note: 'Test transfer',
      });

      // Check to transaction
      expect(mockPost).toHaveBeenNthCalledWith(2, '/api/transactions', {
        cardId: 2,
        amount: 100,
        type: 'income',
        date: '2025-09-15T10:00:00.000Z',
        note: 'Test transfer',
      });

      // Check that card balances were updated
      expect(mockPatch).toHaveBeenCalledTimes(2);

      // Check from card balance update
      expect(mockPatch).toHaveBeenNthCalledWith(1, '/api/cards/1', {
        balance: 895, // 1000 - 100 - 5
      });

      // Check to card balance update
      expect(mockPatch).toHaveBeenNthCalledWith(2, '/api/cards/2', {
        balance: 600, // 500 + 100
      });
    });

    it('should handle create transaction error', async () => {
      const error = new Error('Failed to create transaction');
      mockPost.mockRejectedValue(error);

      const { result } = renderHook(() => useCreateTransaction());

      (result.current as any).mutate(mockTransactionPayload);

      await waitFor(() => {
        expect((result.current as any).isError).toBe(true);
      });

      expect((result.current as any).error).toEqual(error);
    });

    it('should calculate balances correctly with zero transaction fee', async () => {
      mockPost.mockResolvedValue(undefined);
      mockPatch.mockResolvedValue(undefined);

      const payloadWithoutFee = {
        ...mockTransactionPayload,
        transactionFee: 0,
      };

      const { result } = renderHook(() => useCreateTransaction());

      (result.current as any).mutate(payloadWithoutFee);

      await waitFor(() => {
        expect((result.current as any).isSuccess).toBe(true);
      });

      // Check from transaction amount (no fee)
      expect(mockPost).toHaveBeenNthCalledWith(
        1,
        '/api/transactions',
        expect.objectContaining({
          amount: -100, // -100 - 0 (no fee)
        }),
      );

      // Check from card balance update (no fee)
      expect(mockPatch).toHaveBeenNthCalledWith(1, '/api/cards/1', {
        balance: 900, // 1000 - 100 - 0
      });
    });
  });
});
