import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { format } from 'date-fns';
import { PricePoint, Ticker } from '../types';

interface ChartProps {
  data: PricePoint[];
  ticker?: Ticker;
}

export function Chart({ data, ticker }: ChartProps) {
  const [range, setRange] = useState('1D');
  const isPositive = ticker ? ticker.change >= 0 : true;
  const color = isPositive ? '#66dd8b' : '#ffb4ab'; // secondary or error from theme

  const formattedData = useMemo(() => {
    return data.map(d => ({
      ...d,
      timeFormatted: format(new Date(d.time), 'HH:mm:ss')
    }));
  }, [data]);

  const minPrice = useMemo(() => {
    if (data.length === 0) return 0;
    return Math.min(...data.map(d => d.price)) * 0.999;
  }, [data]);

  const maxPrice = useMemo(() => {
    if (data.length === 0) return 0;
    return Math.max(...data.map(d => d.price)) * 1.001;
  }, [data]);

  if (!ticker || data.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-on-surface-variant font-label uppercase tracking-widest text-xs">
        Loading chart data...
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col">
      <div className="mb-8 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-on-surface font-headline">{ticker.name} <span className="text-on-surface-variant text-sm ml-2">({ticker.symbol})</span></h1>
          <div className="flex items-end mt-2">
            <span className="text-3xl font-headline font-bold text-on-surface mr-4">
              ${ticker.price.toFixed(2)}
            </span>
            <span className={`text-sm font-bold mb-1 ${isPositive ? 'text-secondary' : 'text-error'}`}>
              {isPositive ? '+' : ''}{ticker.change.toFixed(2)} ({ticker.changePercent.toFixed(2)}%)
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          {['1D', '5D', '1M', 'YTD'].map(r => (
            <button 
              key={r} 
              onClick={() => setRange(r)}
              className={`px-3 py-1 rounded text-xs font-bold transition-colors ${range === r ? 'bg-surface-container-high text-on-surface' : 'text-on-surface-variant hover:text-on-surface'}`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formattedData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.2}/>
                <stop offset="95%" stopColor={color} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#252b36" vertical={false} />
            <XAxis 
              dataKey="timeFormatted" 
              stroke="#8a91a6" 
              tick={{ fill: '#8a91a6', fontSize: 10, fontFamily: 'Inter' }}
              tickMargin={10}
              minTickGap={30}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              domain={[minPrice, maxPrice]} 
              stroke="#8a91a6"
              tick={{ fill: '#8a91a6', fontSize: 10, fontFamily: 'Inter' }}
              tickFormatter={(val) => `$${val.toFixed(2)}`}
              orientation="right"
              tickMargin={10}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ backgroundColor: '#131722', borderColor: '#252b36', color: '#e2e4e9', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
              itemStyle={{ color: '#e2e4e9', fontWeight: 'bold' }}
              labelStyle={{ color: '#8a91a6', marginBottom: '4px', fontSize: '12px' }}
              formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke={color} 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorPrice)" 
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
