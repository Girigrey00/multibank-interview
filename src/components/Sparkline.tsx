import React from 'react';
import { PricePoint } from '../types';

interface SparklineProps {
  data: PricePoint[];
  color: string;
  className?: string;
}

export function Sparkline({ data, color, className = '' }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const min = Math.min(...data.map(d => d.price));
  const max = Math.max(...data.map(d => d.price));
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * 100;
    const y = 20 - ((d.price - min) / range) * 20; // SVG height is 20
    return `${x} ${y}`;
  }).join(' L ');

  return (
    <svg className={`w-full h-8 fill-none stroke-2 ${className}`} viewBox="0 0 100 20" preserveAspectRatio="none">
      <path d={`M ${points}`} stroke={color} />
    </svg>
  );
}
