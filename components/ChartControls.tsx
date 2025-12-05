import React from 'react';
import { TIME_RANGES } from '../constants';
import { TimeRange } from '../types';

interface ChartControlsProps {
  selectedRange: TimeRange;
  onRangeChange: (range: TimeRange) => void;
  disabled: boolean;
}

export const ChartControls: React.FC<ChartControlsProps> = ({ selectedRange, onRangeChange, disabled }) => {
  return (
    <div className="flex flex-wrap gap-2 p-1 bg-gray-100 rounded-lg w-fit">
      {TIME_RANGES.map((range) => (
        <button
          key={range.value}
          onClick={() => onRangeChange(range.value)}
          disabled={disabled}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
            selectedRange === range.value
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200/50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
};
