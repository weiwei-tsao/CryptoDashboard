import React from 'react';
import { MarketData } from '../types';
import { Skeleton } from './Skeleton';

interface MarketStatsProps {
  data: MarketData | null;
  isLoading: boolean;
}

const StatCard: React.FC<{ label: string; value: string; isLoading: boolean }> = ({ label, value, isLoading }) => (
  <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
    <div className="text-sm font-medium text-gray-500 mb-1">{label}</div>
    {isLoading ? (
      <Skeleton className="h-6 w-24" />
    ) : (
      <div className="text-lg font-bold text-gray-900">{value}</div>
    )}
  </div>
);

export const MarketStats: React.FC<MarketStatsProps> = ({ data, isLoading }) => {
  const formatNumber = (num: number, currency: boolean = true) => {
    if (num >= 1e12) return (currency ? '$' : '') + (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (currency ? '$' : '') + (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (currency ? '$' : '') + (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (currency ? '$' : '') + (num / 1e3).toFixed(2) + 'K';
    return num.toString();
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
      <StatCard 
        label="Market Cap" 
        value={data ? formatNumber(data.market_cap) : 'N/A'} 
        isLoading={isLoading} 
      />
      <StatCard 
        label="Volume (24h)" 
        value={data ? formatNumber(data.total_volume) : 'N/A'} 
        isLoading={isLoading} 
      />
      <StatCard 
        label="Circulating Supply" 
        value={data ? `${formatNumber(data.circulating_supply, false)} ${data.symbol.toUpperCase()}` : 'N/A'} 
        isLoading={isLoading} 
      />
      <StatCard 
        label="Total Supply" 
        value={data && data.total_supply ? `${formatNumber(data.total_supply, false)} ${data.symbol.toUpperCase()}` : '∞'} 
        isLoading={isLoading} 
      />
    </div>
  );
};
