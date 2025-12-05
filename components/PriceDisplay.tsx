import React from 'react';
import { MarketData } from '../types';
import { ArrowUp, ArrowDown, RefreshCcw } from 'lucide-react';
import { Skeleton } from './Skeleton';

interface PriceDisplayProps {
  data: MarketData | null;
  isLoading: boolean;
  isRefreshing: boolean;
  lastUpdated: Date | null;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({ data, isLoading, isRefreshing, lastUpdated }) => {
  if (isLoading && !data) {
    return (
      <div className="space-y-4 mb-8">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-32" />
      </div>
    );
  }

  if (!data) return null;

  const isPositive = data.price_change_24h >= 0;
  const ColorClass = isPositive ? 'text-green-500' : 'text-red-500';

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(val);
  };

  const formatChange = (val: number) => {
    const absVal = Math.abs(val);
    const prefix = isPositive ? '+' : '-';
    return `${prefix}${new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(absVal)}`;
  };

  return (
    <div className="mb-8">
      <div className="flex items-end flex-wrap gap-4">
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
          {formatCurrency(data.current_price)}
        </h1>
        <div className={`flex items-center text-xl font-semibold mb-2 ${ColorClass}`}>
          {isPositive ? <ArrowUp size={24} /> : <ArrowDown size={24} />}
          <span className="ml-1">{formatChange(data.price_change_24h)}</span>
          <span className="ml-2">({data.price_change_percentage_24h.toFixed(2)}%)</span>
        </div>
      </div>
      
      <div className="flex items-center mt-3 space-x-3 text-sm text-gray-400">
        <span>Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : '...'}</span>
        {isRefreshing && <RefreshCcw size={14} className="animate-spin text-blue-500" />}
      </div>
    </div>
  );
};
