import React, { useState, useEffect, useCallback } from 'react';
import { MarketData, ChartPoint, TimeRange } from './types';
import { SUPPORTED_COINS, REFRESH_INTERVAL } from './constants';
import { fetchMarketData, fetchChartData } from './services/cryptoService';
import { CoinSelector } from './components/CoinSelector';
import { PriceDisplay } from './components/PriceDisplay';
import { ChartControls } from './components/ChartControls';
import { PriceChart } from './components/PriceChart';
import { MarketStats } from './components/MarketStats';
import { ErrorBanner } from './components/ErrorBanner';
import { LayoutDashboard } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [selectedCoinId, setSelectedCoinId] = useState<string>(SUPPORTED_COINS[0].id);
  const [timeRange, setTimeRange] = useState<TimeRange>(TimeRange.MAX);
  
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  
  // Loading States
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  // Meta
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Helper to load data
  const loadData = useCallback(async (isRefresh = false, rangeChangeOnly = false) => {
    setError(null);
    
    if (!isRefresh && !rangeChangeOnly) {
      setIsInitialLoading(true);
      // Clear data to prevent showing old data mixed with new errors
      setMarketData(null);
      setChartData([]);
    }
    
    if (rangeChangeOnly) setIsChartLoading(true);
    if (isRefresh) setIsRefreshing(true);

    try {
      // Execute requests sequentially to avoid hitting rate limits with burst requests
      
      // 1. Fetch Market Data (if needed)
      if (!rangeChangeOnly) {
        const marketResult = await fetchMarketData(selectedCoinId);
        setMarketData(marketResult);
        
        // Small delay to be gentle on the API rate limiter
        if (!isRefresh) await new Promise(r => setTimeout(r, 300));
      }
      
      // 2. Fetch Chart Data
      const chartResult = await fetchChartData(selectedCoinId, timeRange);
      setChartData(chartResult);

      setLastUpdated(new Date());
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch data. Please try again.');
    } finally {
      setIsInitialLoading(false);
      setIsChartLoading(false);
      setIsRefreshing(false);
    }
  }, [selectedCoinId, timeRange]);

  // Initial Load & Coin Change
  useEffect(() => {
    loadData(false, false);
  }, [selectedCoinId]);

  // Range Change
  useEffect(() => {
    loadData(false, true);
  }, [timeRange]);

  // Auto Refresh Interval
  useEffect(() => {
    const intervalId = setInterval(() => {
      loadData(true, false);
    }, REFRESH_INTERVAL);

    return () => clearInterval(intervalId);
  }, [loadData]);

  // Derived state
  const isPositiveTrend = marketData ? marketData.price_change_24h >= 0 : true;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <LayoutDashboard size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">CryptoPulse</h1>
          </div>
          <CoinSelector 
            selectedId={selectedCoinId} 
            onSelect={setSelectedCoinId} 
            isLoading={isInitialLoading && !marketData}
          />
        </header>

        {/* Error Banner */}
        {error && (
          <ErrorBanner message={error} onRetry={() => loadData(false, error.includes('Chart') || chartData.length === 0)} />
        )}

        {/* Main Content Card */}
        <main className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
          
          {/* Price Section */}
          <PriceDisplay 
            data={marketData} 
            isLoading={isInitialLoading} 
            isRefreshing={isRefreshing}
            lastUpdated={lastUpdated}
          />

          {/* Chart Controls */}
          <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
             <h3 className="text-lg font-semibold text-gray-800">Price History</h3>
             <ChartControls 
                selectedRange={timeRange} 
                onRangeChange={setTimeRange} 
                disabled={isInitialLoading || !!error}
             />
          </div>

          {/* Chart Area */}
          <div className="border-t border-gray-100 pt-6">
             <PriceChart 
               data={chartData} 
               isLoading={isInitialLoading || isChartLoading} 
               timeRange={timeRange}
               isPositive={isPositiveTrend}
             />
          </div>

          {/* Market Stats */}
          <div className="border-t border-gray-100 mt-8 pt-8">
             <h3 className="text-lg font-semibold text-gray-800 mb-4">Market Statistics</h3>
             <MarketStats data={marketData} isLoading={isInitialLoading} />
          </div>

        </main>
        
        <footer className="text-center text-sm text-gray-400 py-6">
          <p>Powered by CryptoCompare API • Updates automatically every 30s</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
