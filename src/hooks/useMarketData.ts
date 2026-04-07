import { useState, useEffect, useCallback, useRef } from 'react';
import { Ticker, PricePoint } from '../types';

export function useMarketData() {
  const [tickers, setTickers] = useState<Record<string, Ticker>>({});
  const [historicalData, setHistoricalData] = useState<Record<string, PricePoint[]>>({});
  const [selectedSymbol, setSelectedSymbol] = useState<string>('AAPL');
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  // Fetch initial historical data for selected symbol
  useEffect(() => {
    if (!selectedSymbol) return;

    const fetchHistorical = async () => {
      try {
        const res = await fetch(`/api/historical/${selectedSymbol}`);
        if (res.ok) {
          const data = await res.json();
          setHistoricalData(prev => ({
            ...prev,
            [selectedSymbol]: data
          }));
        }
      } catch (err) {
        console.error('Failed to fetch historical data', err);
      }
    };

    if (!historicalData[selectedSymbol]) {
      fetchHistorical();
    }
  }, [selectedSymbol]);

  // Setup WebSocket connection
  useEffect(() => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/prices`;
    
    const connect = () => {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
      };

      ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          
          if (message.type === 'INIT' || message.type === 'UPDATE') {
            const updates: Ticker[] = message.data;
            
            setTickers(prev => {
              const next = { ...prev };
              updates.forEach(ticker => {
                next[ticker.symbol] = ticker;
              });
              return next;
            });

            // Update historical data for the currently selected symbol to keep chart live
            if (message.type === 'UPDATE') {
              setHistoricalData(prev => {
                const next = { ...prev };
                updates.forEach(ticker => {
                  if (next[ticker.symbol]) {
                    const newPoint = {
                      time: new Date().toISOString(),
                      price: ticker.price
                    };
                    // Keep last 60 points
                    next[ticker.symbol] = [...next[ticker.symbol].slice(-59), newPoint];
                  }
                });
                return next;
              });
            }
          }
        } catch (err) {
          console.error('Error parsing WebSocket message', err);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        // Reconnect after 3 seconds
        setTimeout(connect, 3000);
      };
      
      ws.onerror = (err) => {
        console.error('WebSocket error', err);
      };
    };

    connect();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  return {
    tickers: Object.values(tickers) as Ticker[],
    selectedTicker: tickers[selectedSymbol],
    historicalData: historicalData[selectedSymbol] || [],
    selectedSymbol,
    setSelectedSymbol,
    isConnected
  };
}
