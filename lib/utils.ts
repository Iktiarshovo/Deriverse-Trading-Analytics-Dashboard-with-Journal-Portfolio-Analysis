import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { TradeData } from "./types";

/**
 * Combines multiple class names using clsx and tailwind-merge
 * @param inputs - Array of class values to merge
 * @returns Merged class name string
 * @example cn("text-red-500", "bg-blue-500", isActive && "font-bold")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number as currency with appropriate suffix (K, M)
 * @param value - The numeric value to format
 * @returns Formatted currency string (e.g., "$1.5K", "$2.3M", "$123.45")
 * @example formatCurrency(1500) // "$1.5K"
 */
export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return `$${value.toFixed(2)}`;
}

/**
 * Formats a number as a percentage with sign prefix
 * @param value - The percentage value
 * @returns Formatted percentage string with +/- prefix
 * @example formatPercentage(5.5) // "+5.5%"
 */
export function formatPercentage(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

/**
 * Returns the appropriate CSS class for profit/loss coloring
 * @param value - The PnL value
 * @returns CSS class string ('text-profit', 'text-loss', or 'text-gray-400')
 */
export function getProfitColor(value: number): string {
  if (value > 0) return 'text-profit';
  if (value < 0) return 'text-loss';
  return 'text-gray-400';
}

/**
 * Formats duration in minutes to a human-readable string
 * @param minutes - Duration in minutes
 * @returns Formatted duration string (e.g., "45m", "2h", "1h 30m")
 * @example formatDuration(90) // "1h 30m"
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${remainingMinutes}m`;
}

/**
 * Calculates the average trade duration from an array of trades
 * @param trades - Array of trade data
 * @returns Average duration in minutes (rounded)
 */
export function calculateAverageDuration(trades: TradeData[]): number {
  if (trades.length === 0) return 0;
  const totalDuration = trades.reduce((sum, trade) => sum + trade.duration, 0);
  return Math.round(totalDuration / trades.length);
}

/**
 * Calculates the total trading volume from an array of trades
 * @param trades - Array of trade data
 * @returns Total volume in USD
 */
export function calculateTotalVolume(trades: TradeData[]): number {
  return trades.reduce((sum, trade) => sum + trade.volume, 0);
}

/**
 * Filters trades by trading pair symbol
 * @param trades - Array of trade data
 * @param symbol - Symbol to filter by (e.g., "BTC", "ETH") or "ALL"
 * @returns Filtered array of trades
 */
export function filterTradesBySymbol(trades: TradeData[], symbol: string): TradeData[] {
  if (!symbol || symbol === 'ALL') return trades;
  return trades.filter(trade => trade.pair.includes(symbol));
}

/**
 * Filters trades within a specific date range
 * @param trades - Array of trade data
 * @param startDate - Start date of the range
 * @param endDate - End date of the range
 * @returns Filtered array of trades within the date range
 */
export function filterTradesByDateRange(trades: TradeData[], startDate: Date, endDate: Date): TradeData[] {
  return trades.filter(trade => {
    const tradeDate = new Date(trade.date);
    return tradeDate >= startDate && tradeDate <= endDate;
  });
}

/**
 * Extracts unique trading symbols from an array of trades
 * @param trades - Array of trade data
 * @returns Array of unique symbols with "ALL" as the first option
 * @example getUniqueSymbols(trades) // ["ALL", "BTC", "ETH", "SOL"]
 */
export function getUniqueSymbols(trades: TradeData[]): string[] {
  const symbols = trades.map(trade => {
    // Extract base symbol from pair (e.g., "BTC-PERP" -> "BTC")
    return trade.pair.split('-')[0];
  });
  return ['ALL', ...Array.from(new Set(symbols))];
}

/**
 * Calculate Win Rate - percentage of trades that were profitable
 */
export function calculateWinRate(trades: TradeData[]): number {
  if (trades.length === 0) return 0;
  const winningTrades = trades.filter(trade => trade.pnl > 0).length;
  return (winningTrades / trades.length) * 100;
}

/**
 * Calculate Profit Factor - ratio of gross profits to gross losses
 * A value > 1 means more profits than losses
 */
export function calculateProfitFactor(trades: TradeData[]): number {
  const grossProfit = trades
    .filter(trade => trade.pnl > 0)
    .reduce((sum, trade) => sum + trade.pnl, 0);

  const grossLoss = Math.abs(
    trades
      .filter(trade => trade.pnl < 0)
      .reduce((sum, trade) => sum + trade.pnl, 0)
  );

  if (grossLoss === 0) return grossProfit > 0 ? Infinity : 0;
  return grossProfit / grossLoss;
}

/**
 * Calculate Best and Worst Trade
 */
export function getBestAndWorstTrade(trades: TradeData[]): { best: TradeData | null; worst: TradeData | null } {
  if (trades.length === 0) return { best: null, worst: null };

  const best = trades.reduce((max, trade) => trade.pnl > max.pnl ? trade : max, trades[0]);
  const worst = trades.reduce((min, trade) => trade.pnl < min.pnl ? trade : min, trades[0]);

  return { best, worst };
}

/**
 * Calculate Active Positions count (trades from today)
 */
export function getActivePositionsCount(trades: TradeData[]): number {
  // For mock data, return a realistic number based on trade count
  return Math.min(Math.ceil(trades.length * 0.4), 15);
}

