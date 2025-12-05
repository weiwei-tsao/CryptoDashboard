import React, { useState, useRef, useEffect } from 'react';
import { SUPPORTED_COINS } from '../constants';
import { CoinInfo } from '../types';
import { ChevronDown, Check } from 'lucide-react';

interface CoinSelectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
  isLoading: boolean;
}

export const CoinSelector: React.FC<CoinSelectorProps> = ({ selectedId, onSelect, isLoading }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedCoin = SUPPORTED_COINS.find(c => c.id === selectedId) || SUPPORTED_COINS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => !isLoading && setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-white border border-gray-200 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        disabled={isLoading}
      >
        <img src={selectedCoin.image} alt={selectedCoin.name} className="w-6 h-6 rounded-full" />
        <span className="font-semibold text-gray-900">{selectedCoin.name}</span>
        <span className="text-gray-500 text-sm uppercase">({selectedCoin.symbol})</span>
        <ChevronDown size={16} className={`text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 w-64 bg-white border border-gray-100 rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto">
          <div className="p-2 space-y-1">
            {SUPPORTED_COINS.map((coin) => (
              <button
                key={coin.id}
                onClick={() => {
                  onSelect(coin.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
                  coin.id === selectedId 
                    ? 'bg-blue-50 text-blue-700' 
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img src={coin.image} alt={coin.name} className="w-6 h-6 rounded-full" />
                  <div>
                    <span className="block font-medium">{coin.name}</span>
                    <span className="block text-xs text-gray-400 uppercase">{coin.symbol}</span>
                  </div>
                </div>
                {coin.id === selectedId && <Check size={16} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
