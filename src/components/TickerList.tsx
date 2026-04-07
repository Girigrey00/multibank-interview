import React from 'react';
import { Ticker } from '../types';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

interface TickerListProps {
  tickers: Ticker[];
  selectedSymbol: string;
  onSelect: (symbol: string) => void;
}

export function TickerList({ tickers, selectedSymbol, onSelect }: TickerListProps) {
  return (
    <div className="flex flex-col h-full bg-gray-900 border-r border-gray-800 overflow-y-auto">
      <div className="p-4 border-b border-gray-800 sticky top-0 bg-gray-900 z-10">
        <h2 className="text-lg font-semibold text-white">Markets</h2>
      </div>
      <div className="flex-1">
        {tickers.map(ticker => {
          const isPositive = ticker.change >= 0;
          const isSelected = ticker.symbol === selectedSymbol;
          
          return (
            <button
              key={ticker.symbol}
              onClick={() => onSelect(ticker.symbol)}
              className={cn(
                "w-full text-left p-4 border-b border-gray-800 hover:bg-gray-800 transition-colors flex items-center justify-between",
                isSelected && "bg-gray-800 border-l-4 border-l-blue-500"
              )}
            >
              <div>
                <div className="font-bold text-white">{ticker.symbol}</div>
                <div className="text-xs text-gray-400">{ticker.name}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-white">${ticker.price.toFixed(2)}</div>
                <div className={cn(
                  "flex items-center text-sm font-medium justify-end",
                  isPositive ? "text-green-400" : "text-red-400"
                )}>
                  {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {Math.abs(ticker.changePercent).toFixed(2)}%
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
