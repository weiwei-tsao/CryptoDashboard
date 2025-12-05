import { CoinInfo, TimeRange } from './types';

export const SUPPORTED_COINS: CoinInfo[] = [
  { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png' },
  { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png' },
  { id: 'binance-coin', symbol: 'bnb', name: 'BNB', image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png' },
  { id: 'solana', symbol: 'sol', name: 'Solana', image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png' },
  { id: 'xrp', symbol: 'xrp', name: 'XRP', image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png' },
  { id: 'cardano', symbol: 'ada', name: 'Cardano', image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png' },
  { id: 'dogecoin', symbol: 'doge', name: 'Dogecoin', image: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png' },
  { id: 'polkadot', symbol: 'dot', name: 'Polkadot', image: 'https://assets.coingecko.com/coins/images/12171/large/polkadot.png' },
  { id: 'polygon', symbol: 'matic', name: 'Polygon', image: 'https://assets.coingecko.com/coins/images/4713/large/matic-token-icon.png' },
  { id: 'chainlink', symbol: 'link', name: 'Chainlink', image: 'https://assets.coingecko.com/coins/images/877/large/chainlink-new-logo.png' },
];

export const TIME_RANGES = [
  { label: '1D', value: TimeRange.ONE_DAY },
  { label: '5D', value: TimeRange.FIVE_DAYS },
  { label: '1M', value: TimeRange.ONE_MONTH },
  { label: '6M', value: TimeRange.SIX_MONTHS },
  { label: 'YTD', value: TimeRange.YTD },
  { label: '1Y', value: TimeRange.ONE_YEAR },
  { label: '5Y', value: TimeRange.FIVE_YEARS },
  { label: 'MAX', value: TimeRange.MAX },
];

export const REFRESH_INTERVAL = 30000; // 30 seconds
export const CRYPTOCOMPARE_BASE_URL = 'https://min-api.cryptocompare.com/data';
