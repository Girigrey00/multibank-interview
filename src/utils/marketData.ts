import { PricePoint } from '../types';

export const generateHistoricalData = (symbol: string, currentPrice: number): PricePoint[] => {
  const data: PricePoint[] = [];
  let price = currentPrice * 0.95; // Start 5% lower
  const now = new Date();
  for (let i = 60; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000); // 1 minute intervals
    price = price + (Math.random() - 0.5) * (currentPrice * 0.005);
    data.push({
      time: time.toISOString(),
      price: Number(price.toFixed(2))
    });
  }
  return data;
};
