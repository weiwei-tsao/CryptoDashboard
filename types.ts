export interface CoinInfo {
  id: string;
  symbol: string;
  name: string;
  image: string;
}

export interface MarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  total_volume: number;
  circulating_supply: number;
  total_supply: number | null;
  price_change_24h: number;
  price_change_percentage_24h: number;
  last_updated: string;
}

export interface ChartPoint {
  timestamp: number;
  price: number;
}

export enum TimeRange {
  ONE_DAY = '1D',
  FIVE_DAYS = '5D',
  ONE_MONTH = '1M',
  SIX_MONTHS = '6M',
  YTD = 'YTD',
  ONE_YEAR = '1Y',
  FIVE_YEARS = '5Y',
  MAX = 'MAX'
}

export interface ApiError {
  message: string;
  code?: number;
}
