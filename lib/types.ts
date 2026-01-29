export interface PnLDataPoint {
  date: string;
  value: number;
  drawdown: number;
}

export interface FeeData {
  funding: number;
  execution: number;
  slippage: number;
  total: number;
}

export interface HistoricalFeeData {
  date: string;
  funding: number;
  execution: number;
  slippage: number;
  total: number;
}

export interface OrderTypeData {
  type: string;
  count: number;
  winRate: number;
}

export interface AssetData {
  symbol: string;
  amount: number;
  price: number;
  value: number;
  allocation: number;
  change: number;
}

export interface TradeData {
  id: string;
  pair: string;
  side: 'LONG' | 'SHORT';
  size: string;
  entry: number;
  exit: number;
  fee: number;
  pnl: number;
  date: string;
  entryTime: string;
  exitTime: string;
  duration: number; // in minutes
  notes: string;
  tags: string[];
  volume: number;
}

export interface MockData {
  pnlHistory: PnLDataPoint[];
  fees: FeeData;
  feeHistory: HistoricalFeeData[];
  orderTypes: OrderTypeData[];
  assets: AssetData[];
  trades: TradeData[];
}
