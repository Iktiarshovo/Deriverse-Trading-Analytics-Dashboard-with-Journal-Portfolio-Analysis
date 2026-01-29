import type { MockData } from './types';

export const MOCK_DATA: MockData = {
    // Folder 1 & 6: PnL Performance
    pnlHistory: Array.from({ length: 30 }, (_, i) => {
        const base = 10000;
        const randomMove = Math.random() * 1000 - 400;
        return {
            date: `Oct ${i + 1}`,
            value: base + (i * 200) + randomMove,
            drawdown: Math.random() * 10 > 7 ? -Math.random() * 500 : 0,
        };
    }),

    // Folder 2: Fee Analysis
    fees: {
        funding: 1240.50 * 0.55,
        execution: 1240.50 * 0.30,
        slippage: 1240.50 * 0.15,
        total: 1240.50,
    },

    feeHistory: Array.from({ length: 7 }, (_, i) => {
        const baseFunding = 1240.50 * 0.55;
        const baseExecution = 1240.50 * 0.30;
        const baseSlippage = 1240.50 * 0.15;
        const dayVariation = 0.8 + Math.random() * 0.4;
        return {
            date: `Day ${i + 1}`,
            funding: baseFunding * dayVariation,
            execution: baseExecution * dayVariation,
            slippage: baseSlippage * dayVariation,
            total: 1240.50 * dayVariation,
        };
    }),

    orderTypes: [
        { type: "Market", count: 45, winRate: 45 },
        { type: "Limit", count: 62, winRate: 68 },
        { type: "Stop", count: 30, winRate: 30 },
    ],

    // Folder 3: Portfolio
    assets: [
        { symbol: "BTC", amount: 2.45, price: 56025.00, value: 137261.25, allocation: 45, change: 1.2 },
        { symbol: "ETH", amount: 14.20, price: 3450.10, value: 48991.42, allocation: 30, change: 4.5 },
        { symbol: "SOL", amount: 250.00, price: 145.80, value: 36450.00, allocation: 15, change: -0.8 },
        { symbol: "USDC", amount: 12450.00, price: 1.00, value: 12450.00, allocation: 10, change: 0.0 },
    ],

    // Folder 5: Journal
    trades: [
        {
            id: "ID123",
            pair: "ETH-PERP",
            side: "LONG",
            size: "5.0 ETH",
            entry: 1540.20,
            exit: 1588.30,
            fee: 4.20,
            pnl: 240.50,
            date: "2023-10-12",
            entryTime: "2023-10-12T14:30:00",
            exitTime: "2023-10-12T15:45:00",
            duration: 75, // 1 hour 15 minutes
            notes: "Breakout retest setup",
            tags: ["#PerfectSetup", "#TrendFollowing"],
            volume: 7701.00
        },
        {
            id: "ID120",
            pair: "BTC-PERP",
            side: "SHORT",
            size: "0.5 BTC",
            entry: 27400.0,
            exit: 27624.0,
            fee: 8.50,
            pnl: -112.00,
            date: "2023-10-11",
            entryTime: "2023-10-11T09:15:00",
            exitTime: "2023-10-11T10:30:00",
            duration: 75, // 1 hour 15 minutes
            notes: "Faded the news too early",
            tags: ["#FOMO", "#CounterTrend"],
            volume: 13700.00
        },
        {
            id: "ID118",
            pair: "SOL-PERP",
            side: "LONG",
            size: "100 SOL",
            entry: 22.40,
            exit: 22.98,
            fee: 1.20,
            pnl: 56.80,
            date: "2023-10-10",
            entryTime: "2023-10-10T16:45:00",
            exitTime: "2023-10-10T17:30:00",
            duration: 45, // 45 minutes
            notes: "",
            tags: [],
            volume: 2240.00
        },
        {
            id: "ID115",
            pair: "BTC-PERP",
            side: "LONG",
            size: "0.3 BTC",
            entry: 26500.0,
            exit: 26850.0,
            fee: 4.20,
            pnl: 105.00,
            date: "2023-10-09",
            entryTime: "2023-10-09T11:00:00",
            exitTime: "2023-10-09T13:30:00",
            duration: 150, // 2 hours 30 minutes
            notes: "Support bounce play",
            tags: ["#Support", "#SwingTrade"],
            volume: 7950.00
        },
        {
            id: "ID112",
            pair: "ETH-PERP",
            side: "SHORT",
            size: "3.0 ETH",
            entry: 1620.0,
            exit: 1595.0,
            fee: 2.50,
            pnl: 75.00,
            date: "2023-10-08",
            entryTime: "2023-10-08T20:15:00",
            exitTime: "2023-10-08T21:45:00",
            duration: 90, // 1 hour 30 minutes
            notes: "Evening reversal",
            tags: ["#Reversal", "#EveningSession"],
            volume: 4860.00
        }
    ]
};
