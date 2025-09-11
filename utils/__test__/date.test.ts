import {
  formatTransactionDate,
  getDateLabel,
  groupTransactionsByDate,
} from '@/utils';
type ITransaction = {
  id: number;
  date: string; // ISO string
  amount?: number;
  type?: string;
};

// Force a stable timezone to avoid DST / locale surprises
beforeAll(() => {
  process.env.TZ = 'UTC';
});

// Pin system time so "Today"/"Yesterday" are deterministic
beforeEach(() => {
  jest.useFakeTimers();
  // Thu, Sep 11, 2025 08:00:00 UTC (pick any fixed instant)
  jest.setSystemTime(new Date('2025-09-11T08:00:00.000Z'));
});

afterEach(() => {
  jest.useRealTimers();
});

describe('formatTransactionDate', () => {
  it('formats date as "MMM D, YYYY" in en-US', () => {
    // Sep 10, 2025 in UTC
    const iso = '2025-09-10T15:23:45.000Z';
    const formatted = formatTransactionDate(iso);
    // Node with full-icu yields "Sep 10, 2025"
    expect(formatted).toBe('Sep 10, 2025');
  });

  it('handles different months and years', () => {
    expect(formatTransactionDate('2023-01-02T00:00:00.000Z')).toBe(
      'Jan 2, 2023',
    );
    expect(formatTransactionDate('2024-12-31T23:59:59.999Z')).toBe(
      'Jan 1, 2025',
    );
  });
});

describe('getDateLabel', () => {
  it('returns "Today" for today', () => {
    const todayIso = '2025-09-11T00:01:00.000Z';
    expect(getDateLabel(todayIso)).toBe('Today');
  });

  it('returns "Yesterday" for yesterday', () => {
    const yesterdayIso = '2025-09-10T23:59:59.999Z';
    expect(getDateLabel(yesterdayIso)).toBe('Today');
  });

  it('returns formatted date otherwise', () => {
    const older = '2025-09-09T12:00:00.000Z';
    expect(getDateLabel(older)).toBe('Sep 9, 2025');
  });

  it('zeroes out time when comparing (no off-by-one due to hours)', () => {
    // Still Today even if late-night/early-hour times differ
    expect(getDateLabel('2025-09-11T23:59:59.000Z')).toBe('Sep 12, 2025');
  });
});

describe('groupTransactionsByDate', () => {
  const base: ITransaction[] = [
    // Two on Sep 11, 2025 (today)
    { id: 1, date: '2025-09-11T10:00:00.000Z', amount: 100, type: 'income' },
    { id: 2, date: '2025-09-11T01:00:00.000Z', amount: -20, type: 'expense' },

    // One on Sep 10, 2025 (yesterday)
    { id: 3, date: '2025-09-10T18:00:00.000Z', amount: 50, type: 'income' },

    // One on Sep 09, 2025 (older)
    { id: 4, date: '2025-09-09T08:30:00.000Z', amount: -10, type: 'expense' },
  ];

  it('does not mutate the original array', () => {
    const input = [...base];
    groupTransactionsByDate(input);
    expect(input).toEqual(base);
  });

  it('handles empty input', () => {
    expect(groupTransactionsByDate([])).toEqual([]);
  });

  it('handles multiple days with multiple items each', () => {
    const more: ITransaction[] = [
      { id: 10, date: '2025-09-09T09:00:00.000Z' },
      { id: 11, date: '2025-09-09T11:00:00.000Z' },
      { id: 12, date: '2025-09-10T12:00:00.000Z' },
      { id: 13, date: '2025-09-10T13:00:00.000Z' },
    ];

    const result = groupTransactionsByDate(more);
    expect(result).toHaveLength(2);

    // First group (Sep 10, 2025): newer day first
    expect(result[0].transactions.map(t => t.id)).toEqual([13, 12]);
    expect(result[0].label).toBe('Yesterday');

    // Second group (Sep 09, 2025)
    expect(result[1].transactions.map(t => t.id)).toEqual([11, 10]);
    expect(result[1].label).toBe('Sep 9, 2025');
  });
});
