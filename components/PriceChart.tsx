import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { ChartPoint, TimeRange } from '../types';
import { Skeleton } from './Skeleton';

interface PriceChartProps {
  data: ChartPoint[];
  isLoading: boolean;
  timeRange: TimeRange;
  isPositive: boolean;
}

export const PriceChart: React.FC<PriceChartProps> = ({ data, isLoading, timeRange, isPositive }) => {
  if (isLoading && data.length === 0) {
    return <Skeleton className="w-full h-[400px] lg:h-[500px] rounded-xl" />;
  }

  const color = isPositive ? '#10B981' : '#EF4444'; // green-500 : red-500

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    if (timeRange === TimeRange.ONE_DAY) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    if (timeRange === TimeRange.FIVE_DAYS || timeRange === TimeRange.ONE_MONTH) {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
    return date.toLocaleDateString([], { month: 'short', year: '2-digit' });
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="w-full h-[300px] sm:h-[400px] lg:h-[500px] mt-6">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={formatDate}
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            minTickGap={50}
          />
          <YAxis 
            domain={['auto', 'auto']}
            tickFormatter={formatCurrency}
            tick={{ fontSize: 12, fill: '#9CA3AF' }}
            axisLine={false}
            tickLine={false}
            width={60}
          />
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            labelFormatter={(label) => new Date(label).toLocaleString()}
            formatter={(value: number) => [
              new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value), 
              'Price'
            ]}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke={color} 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
