import express from 'express';
import { createServer as createViteServer } from 'vite';
import { WebSocketServer, WebSocket } from 'ws';
import http from 'http';
import path from 'path';
import { generateHistoricalData } from './src/utils/marketData';

const PORT = 3000;

// Mock Data Models
interface Ticker {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

interface PricePoint {
  time: string;
  price: number;
}

// Initial Ticker Data
const tickers: Record<string, Ticker> = {
  'AAPL': { symbol: 'AAPL', name: 'Apple Inc.', price: 175.50, change: 0, changePercent: 0 },
  'TSLA': { symbol: 'TSLA', name: 'Tesla, Inc.', price: 210.25, change: 0, changePercent: 0 },
  'BTC-USD': { symbol: 'BTC-USD', name: 'Bitcoin', price: 65430.00, change: 0, changePercent: 0 },
  'GOOGL': { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 140.10, change: 0, changePercent: 0 },
  'MSFT': { symbol: 'MSFT', name: 'Microsoft Corp.', price: 405.80, change: 0, changePercent: 0 },
};

// Generate historical data
const historicalData: Record<string, PricePoint[]> = {};

Object.keys(tickers).forEach(symbol => {
  historicalData[symbol] = generateHistoricalData(symbol, tickers[symbol].price);
});

async function startServer() {
  const app = express();
  const server = http.createServer(app);
  
  // WebSocket Server
  const wss = new WebSocketServer({ server, path: '/ws/prices' });
  
  const clients = new Set<WebSocket>();
  
  wss.on('connection', (ws) => {
    clients.add(ws);
    
    // Send initial state
    ws.send(JSON.stringify({ type: 'INIT', data: Object.values(tickers) }));
    
    ws.on('close', () => {
      clients.delete(ws);
    });
  });

  // Simulate market movements
  setInterval(() => {
    const updates: Ticker[] = [];
    Object.keys(tickers).forEach(symbol => {
      const ticker = tickers[symbol];
      // Random walk
      const volatility = symbol === 'BTC-USD' ? 0.002 : 0.0005;
      const changeAmount = ticker.price * (Math.random() - 0.5) * volatility;
      
      const newPrice = Number((ticker.price + changeAmount).toFixed(2));
      const change = Number((newPrice - historicalData[symbol][0].price).toFixed(2));
      const changePercent = Number(((change / historicalData[symbol][0].price) * 100).toFixed(2));
      
      tickers[symbol] = {
        ...ticker,
        price: newPrice,
        change,
        changePercent
      };
      updates.push(tickers[symbol]);
      
      // Update historical data (keep last 60 points)
      historicalData[symbol].push({
        time: new Date().toISOString(),
        price: newPrice
      });
      if (historicalData[symbol].length > 60) {
        historicalData[symbol].shift();
      }
    });

    // Broadcast updates
    const message = JSON.stringify({ type: 'UPDATE', data: updates });
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  }, 1000); // 1 second updates

  // REST API Routes
  app.use(express.json());

  // Alerts Data
  let alerts = [
    { id: '1', asset: 'AAPL', condition: 'Price drops below', value: '$165.00', type: 'Price Alert', status: 'Active' },
    { id: '2', asset: 'BTC-USD', condition: 'Price exceeds', value: '$70,000.00', type: 'Price Alert', status: 'Active' },
    { id: '3', asset: 'TSLA', condition: 'Volatility exceeds', value: '5% in 1H', type: 'Volatility Alert', status: 'Active' },
    { id: '4', asset: 'Portfolio', condition: 'Total value drops below', value: '$12,000,000', type: 'Account Alert', status: 'Active' },
  ];

  app.get('/api/alerts', (req, res) => {
    res.json(alerts);
  });

  app.post('/api/alerts', (req, res) => {
    const newAlert = {
      id: Date.now().toString(),
      ...req.body,
      status: 'Active'
    };
    alerts.push(newAlert);
    res.status(201).json(newAlert);
  });

  app.delete('/api/alerts/:id', (req, res) => {
    alerts = alerts.filter(a => a.id !== req.params.id);
    res.status(204).send();
  });

  // News Data
  const news = [
    { id: '1', category: 'Monetary Policy', title: 'Fed Signals Potential Rate Cut in Q3 Amid Cooling Inflation Data', source: 'Reuters', time: '4 mins ago', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=200' },
    { id: '2', category: 'Digital Assets', title: 'Institutional Inflows into Bitcoin ETFs Reach Record Highs This Week', source: 'Bloomberg', time: '12 mins ago', image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&q=80&w=200' },
    { id: '3', category: 'Equities', title: 'Tech Sector Rally Continues as AI Adoption Accelerates Across Enterprise', source: 'WSJ', time: '1 hour ago', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=200' },
    { id: '4', category: 'Commodities', title: 'Gold Prices Surge Past $2,100 on Safe-Haven Demand', source: 'Financial Times', time: '2 hours ago', image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&q=80&w=200' },
  ];

  app.get('/api/news', (req, res) => {
    res.json(news);
  });

  app.get('/api/tickers', (req, res) => {
    res.json(Object.values(tickers));
  });

  app.get('/api/historical/:symbol', (req, res) => {
    const symbol = req.params.symbol;
    if (historicalData[symbol]) {
      res.json(historicalData[symbol]);
    } else {
      res.status(404).json({ error: 'Ticker not found' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
