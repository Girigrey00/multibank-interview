import { describe, it, expect } from 'vitest';
import { generateHistoricalData } from './marketData';

describe('Market Data Utils', () => {
  it('should generate 61 historical data points', () => {
    const data = generateHistoricalData('AAPL', 150);
    expect(data.length).toBe(61);
  });

  it('should have valid price points', () => {
    const data = generateHistoricalData('AAPL', 150);
    expect(data[0].price).toBeGreaterThan(0);
    expect(data[0].time).toBeDefined();
  });
});
