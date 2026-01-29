import {
    cn,
    formatCurrency,
    formatPercentage,
    getProfitColor,
    formatDuration,
    calculateAverageDuration,
    calculateTotalVolume,
    calculateWinRate,
    calculateProfitFactor,
    getBestAndWorstTrade,
    getActivePositionsCount,
    filterTradesBySymbol,
    filterTradesByDateRange,
    getUniqueSymbols,
} from '../utils';
import { TradeData } from '../types';

// Mock trade data for testing
const mockTrades: TradeData[] = [
    {
        id: 'T1',
        pair: 'BTC-PERP',
        side: 'LONG',
        size: '1 BTC',
        entry: 50000,
        exit: 52000,
        fee: 10,
        pnl: 1990,
        date: '2023-10-15',
        entryTime: '2023-10-15T10:00:00',
        exitTime: '2023-10-15T12:00:00',
        duration: 120,
        notes: 'Breakout trade',
        tags: ['#Breakout'],
        volume: 50000,
    },
    {
        id: 'T2',
        pair: 'ETH-PERP',
        side: 'SHORT',
        size: '10 ETH',
        entry: 2000,
        exit: 2100,
        fee: 5,
        pnl: -1005,
        date: '2023-10-14',
        entryTime: '2023-10-14T14:00:00',
        exitTime: '2023-10-14T15:30:00',
        duration: 90,
        notes: 'Failed short',
        tags: ['#CounterTrend'],
        volume: 20000,
    },
    {
        id: 'T3',
        pair: 'SOL-PERP',
        side: 'LONG',
        size: '100 SOL',
        entry: 25,
        exit: 27,
        fee: 2,
        pnl: 198,
        date: '2023-10-13',
        entryTime: '2023-10-13T09:00:00',
        exitTime: '2023-10-13T09:45:00',
        duration: 45,
        notes: '',
        tags: [],
        volume: 2500,
    },
];

describe('cn (className merge)', () => {
    it('merges class names correctly', () => {
        expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500');
    });

    it('handles conditional classes', () => {
        expect(cn('base', false && 'hidden', true && 'visible')).toBe('base visible');
    });

    it('handles undefined and null', () => {
        expect(cn('base', undefined, null)).toBe('base');
    });
});

describe('formatCurrency', () => {
    it('formats values under 1000', () => {
        expect(formatCurrency(123.45)).toBe('$123.45');
    });

    it('formats values in thousands', () => {
        expect(formatCurrency(1500)).toBe('$1.5K');
        expect(formatCurrency(12345)).toBe('$12.3K');
    });

    it('formats values in millions', () => {
        expect(formatCurrency(1500000)).toBe('$1.5M');
        expect(formatCurrency(12345678)).toBe('$12.3M');
    });
});

describe('formatPercentage', () => {
    it('formats positive percentages with + sign', () => {
        expect(formatPercentage(5.5)).toBe('+5.5%');
    });

    it('formats negative percentages with - sign', () => {
        expect(formatPercentage(-3.2)).toBe('-3.2%');
    });

    it('formats zero with + sign', () => {
        expect(formatPercentage(0)).toBe('+0.0%');
    });
});

describe('getProfitColor', () => {
    it('returns profit color for positive values', () => {
        expect(getProfitColor(100)).toBe('text-profit');
    });

    it('returns loss color for negative values', () => {
        expect(getProfitColor(-50)).toBe('text-loss');
    });

    it('returns neutral color for zero', () => {
        expect(getProfitColor(0)).toBe('text-gray-400');
    });
});

describe('formatDuration', () => {
    it('formats minutes under 60', () => {
        expect(formatDuration(45)).toBe('45m');
    });

    it('formats exact hours', () => {
        expect(formatDuration(120)).toBe('2h');
    });

    it('formats hours and minutes', () => {
        expect(formatDuration(90)).toBe('1h 30m');
    });
});

describe('calculateAverageDuration', () => {
    it('calculates average correctly', () => {
        expect(calculateAverageDuration(mockTrades)).toBe(85); // (120+90+45)/3 = 85
    });

    it('returns 0 for empty array', () => {
        expect(calculateAverageDuration([])).toBe(0);
    });
});

describe('calculateTotalVolume', () => {
    it('sums all trade volumes', () => {
        expect(calculateTotalVolume(mockTrades)).toBe(72500); // 50000+20000+2500
    });

    it('returns 0 for empty array', () => {
        expect(calculateTotalVolume([])).toBe(0);
    });
});

describe('calculateWinRate', () => {
    it('calculates win rate correctly', () => {
        // 2 winning trades out of 3
        expect(calculateWinRate(mockTrades)).toBeCloseTo(66.67, 1);
    });

    it('returns 0 for empty array', () => {
        expect(calculateWinRate([])).toBe(0);
    });

    it('returns 100 for all winning trades', () => {
        const winners = mockTrades.filter(t => t.pnl > 0);
        expect(calculateWinRate(winners)).toBe(100);
    });
});

describe('calculateProfitFactor', () => {
    it('calculates profit factor correctly', () => {
        // Gross profit: 1990 + 198 = 2188
        // Gross loss: 1005
        // Profit factor: 2188 / 1005 ≈ 2.18
        expect(calculateProfitFactor(mockTrades)).toBeCloseTo(2.18, 1);
    });

    it('returns Infinity for no losses', () => {
        const winners = mockTrades.filter(t => t.pnl > 0);
        expect(calculateProfitFactor(winners)).toBe(Infinity);
    });

    it('returns 0 for empty array', () => {
        expect(calculateProfitFactor([])).toBe(0);
    });
});

describe('getBestAndWorstTrade', () => {
    it('identifies best and worst trades', () => {
        const result = getBestAndWorstTrade(mockTrades);
        expect(result.best?.id).toBe('T1');
        expect(result.worst?.id).toBe('T2');
    });

    it('returns null for empty array', () => {
        const result = getBestAndWorstTrade([]);
        expect(result.best).toBeNull();
        expect(result.worst).toBeNull();
    });
});

describe('getActivePositionsCount', () => {
    it('returns count based on trade count', () => {
        const count = getActivePositionsCount(mockTrades);
        expect(count).toBeGreaterThan(0);
        expect(count).toBeLessThanOrEqual(15);
    });
});

describe('filterTradesBySymbol', () => {
    it('filters by symbol correctly', () => {
        const btcTrades = filterTradesBySymbol(mockTrades, 'BTC');
        expect(btcTrades).toHaveLength(1);
        expect(btcTrades[0].pair).toBe('BTC-PERP');
    });

    it('returns all trades for "ALL"', () => {
        expect(filterTradesBySymbol(mockTrades, 'ALL')).toHaveLength(3);
    });

    it('returns all trades for empty symbol', () => {
        expect(filterTradesBySymbol(mockTrades, '')).toHaveLength(3);
    });
});

describe('filterTradesByDateRange', () => {
    it('filters by date range correctly', () => {
        const start = new Date('2023-10-14');
        const end = new Date('2023-10-15');
        const filtered = filterTradesByDateRange(mockTrades, start, end);
        expect(filtered).toHaveLength(2);
    });
});

describe('getUniqueSymbols', () => {
    it('extracts unique symbols with ALL first', () => {
        const symbols = getUniqueSymbols(mockTrades);
        expect(symbols[0]).toBe('ALL');
        expect(symbols).toContain('BTC');
        expect(symbols).toContain('ETH');
        expect(symbols).toContain('SOL');
        expect(symbols).toHaveLength(4);
    });
});
