import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  onRetry: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onRetry }) => {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center justify-between">
      <div className="flex items-center space-x-3 text-red-700">
        <AlertCircle size={20} />
        <span>{message}</span>
      </div>
      <button
        onClick={onRetry}
        className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-red-200 text-red-600 rounded-md hover:bg-red-50 transition-colors text-sm font-medium"
      >
        <RotateCcw size={14} />
        <span>Retry</span>
      </button>
    </div>
  );
};
