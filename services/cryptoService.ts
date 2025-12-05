import { MarketData, ChartPoint, TimeRange } from '../types';
import { CRYPTOCOMPARE_BASE_URL, SUPPORTED_COINS } from '../constants';

const CACHE_PREFIX = 'crypto_pulse_cp_v3_';

// --- Cache Helpers ---
const getStorageItem = (key: string) => {
  try { return localStorage.getItem(CACHE_PREFIX + key); } catch (e) { return null; }
};

const setStorageItem = (key: string, value: string) => {
  try { localStorage.setItem(CACHE_PREFIX + key, value); } catch (e) { console.warn('LocalStorage unavailable'); }
};

const getCache = (key: string) => {
  const item = getStorageItem(key);
  if (!item) return null;
  try {
    const { data, timestamp, ttl } = JSON.parse(item);
    if (Date.now() - timestamp < ttl) return data;
    try { localStorage.removeItem(CACHE_PREFIX + key); } catch {}
    return null;
  } catch { return null; }
};

const setCache = (key: string, data: any, ttl: number) => {
  setStorageItem(key, JSON.stringify({ data, timestamp: Date.now(), ttl }));
};

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- API Fetcher ---
const fetchWithRetry = async (url: string, retries = 2): Promise<any> => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }

      const json = await response.json();
      
      // CryptoCompare specific error check
      if (json.Response === 'Error') {
         throw new Error(json.Message || 'API returned an error');
      }
      
      return json;
    } catch (error: any) {
      if (i === retries - 1) throw error;
      await wait(1000);
    }
  }
};

// --- Helper ---
const getSymbol = (coinId: string): string => {
  const coin = SUPPORTED_COINS.find(c => c.id === coinId);
  return coin ? coin.symbol.toUpperCase() : 'BTC';
};

// --- Service Methods ---

export const fetchMarketData = async (coinId: string): Promise<MarketData> => {
  const symbol = getSymbol(coinId);
  const cacheKey = `market_cp_${symbol}`;
  const cachedData = getCache(cacheKey);
  if (cachedData) return cachedData;

  try {
    // Fetch full market data for the symbol
    const url = `${CRYPTOCOMPARE_BASE_URL}/pricemultifull?fsyms=${symbol}&tsyms=USD`;
    const json = await fetchWithRetry(url);
    
    const raw = json.RAW?.[symbol]?.USD;
    if (!raw) throw new Error(`No market data found for ${symbol}`);

    const coinInfo = SUPPORTED_COINS.find(c => c.id === coinId);
    
    const result: MarketData = {
      id: coinId,
      symbol: symbol.toLowerCase(),
      name: coinInfo?.name || symbol,
      image: coinInfo?.image || '',
      current_price: raw.PRICE,
      market_cap: raw.MKTCAP,
      total_volume: raw.TOTALVOLUME24H, // or VOLUME24HOUR
      circulating_supply: raw.SUPPLY,
      total_supply: raw.SUPPLY, // CryptoCompare doesn't always provide max supply easily
      price_change_24h: raw.CHANGE24HOUR,
      price_change_percentage_24h: raw.CHANGEPCT24HOUR,
      last_updated: new Date().toISOString()
    };

    setCache(cacheKey, result, 30000); // 30s cache
    return result;
  } catch (error) {
    console.error('Fetch Market Data Error:', error);
    throw error;
  }
};

export const fetchChartData = async (coinId: string, range: TimeRange): Promise<ChartPoint[]> => {
  const symbol = getSymbol(coinId);
  const cacheKey = `chart_cp_${symbol}_${range}`;
  const cachedData = getCache(cacheKey);
  if (cachedData) return cachedData;

  let endpoint = 'histoday';
  let limit = 30;
  let aggregate = 1;

  // Configuration for CryptoCompare v2 API
  switch (range) {
    case TimeRange.ONE_DAY:
      endpoint = 'histominute';
      limit = 1440; // Full day in minutes
      aggregate = 10; // Reduce points: 144 points
      break;
    case TimeRange.FIVE_DAYS:
      endpoint = 'histohour';
      limit = 120; // 5 days * 24 hours
      break;
    case TimeRange.ONE_MONTH:
      endpoint = 'histohour';
      limit = 720; // 30 days * 24 hours
      aggregate = 6; // 6h intervals ~120 points
      break;
    case TimeRange.SIX_MONTHS:
      endpoint = 'histoday';
      limit = 180;
      break;
    case TimeRange.YTD:
      endpoint = 'histoday';
      limit = 365; // Approximate, fallback to days
      break;
    case TimeRange.ONE_YEAR:
      endpoint = 'histoday';
      limit = 365;
      break;
    case TimeRange.FIVE_YEARS:
      endpoint = 'histoday';
      limit = 1825;
      break;
    case TimeRange.MAX:
      endpoint = 'histoday';
      limit = 2000;
      // To get full history we might need multiple calls or just max limit
      // CryptoCompare free limit is 2000 points per call
      break;
  }

  try {
    const url = `${CRYPTOCOMPARE_BASE_URL}/v2/${endpoint}?fsym=${symbol}&tsym=USD&limit=${limit}&aggregate=${aggregate}`;
    const json = await fetchWithRetry(url);
    
    const dataPoints = json.Data?.Data;
    
    if (!dataPoints || !Array.isArray(dataPoints)) {
      throw new Error('Invalid chart data structure');
    }

    // Filter YTD strictly if needed, otherwise rely on limit
    let filteredData = dataPoints;
    if (range === TimeRange.YTD) {
        const startOfYear = new Date(new Date().getFullYear(), 0, 1).getTime() / 1000;
        filteredData = dataPoints.filter((p: any) => p.time >= startOfYear);
    }

    const formattedData: ChartPoint[] = filteredData.map((item: any) => ({
      timestamp: item.time * 1000, // Convert unix seconds to ms
      price: item.close
    }));

    setCache(cacheKey, formattedData, 60000); // 1 min cache for charts
    return formattedData;
  } catch (error) {
    console.error('Fetch Chart Data Error:', error);
    throw error;
  }
};
