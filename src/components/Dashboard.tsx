import React, { useState, useEffect } from 'react';
import { useMarketData } from '../hooks/useMarketData';
import { Sparkline } from './Sparkline';
import { Chart } from './Chart';
import { TrendingUp, ArrowUpRight, MoreVertical, Newspaper, BellRing } from 'lucide-react';

interface Alert {
  id: string;
  asset: string;
  condition: string;
  value: string;
  type: string;
  status: string;
}

interface NewsItem {
  id: string;
  category: string;
  title: string;
  source: string;
  time: string;
  image: string;
}

export function Dashboard() {
  const { tickers, historicalData, isConnected, selectedSymbol, setSelectedSymbol, selectedTicker } = useMarketData();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch('/api/alerts');
        if (res.ok) {
          const data = await res.json();
          setAlerts(data.slice(0, 3)); // Show top 3 alerts
        }
      } catch (err) {
        console.error('Failed to fetch alerts', err);
      }
    };
    
    const fetchNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (res.ok) {
          const data = await res.json();
          setNews(data.slice(0, 2)); // Show top 2 news items
        }
      } catch (err) {
        console.error('Failed to fetch news', err);
      }
    };

    fetchAlerts();
    fetchNews();
  }, []);

  // Filter for specific tickers to match design if they exist, otherwise show first 3
  const displayTickers = tickers.filter(t => ['AAPL', 'TSLA', 'BTC-USD'].includes(t.symbol));

  return (
    <div className="flex-1 ml-0 md:ml-64 p-8 bg-background overflow-y-auto h-[calc(100vh-4rem)]">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Market Landscape</h1>
          <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Real-time Global Institutional Feed</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-4 py-2 rounded-lg flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-secondary animate-pulse' : 'bg-error'}`}></span>
            <span className={`text-xs font-label uppercase tracking-wider ${isConnected ? 'text-secondary' : 'text-error'}`}>
              {isConnected ? 'Live Network Stable' : 'Disconnected'}
            </span>
          </div>
        </div>
      </header>

      {/* Market Indices Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* S&P 500 Card */}
        <div className="md:col-span-2 p-6 rounded-xl bg-surface-container-lowest relative overflow-hidden group border border-outline-variant/15">
          <div className="absolute top-0 right-0 p-6">
            <TrendingUp className="w-16 h-16 text-primary/10 group-hover:text-primary/20 transition-colors" />
          </div>
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-on-surface-variant font-label text-xs uppercase tracking-widest">S&P 500 Index</h3>
                <p className="text-3xl font-bold font-headline mt-1">5,137.08</p>
              </div>
              <div className="text-right">
                <p className="text-secondary font-bold font-headline text-lg">+1.24%</p>
                <p className="text-on-surface-variant text-xs mt-1">+$63.12 Today</p>
              </div>
            </div>
            <div className="h-32 flex items-end gap-1">
              {[50, 66, 33, 75, 50, 80, 66, 85].map((h, i) => (
                <div key={i} className="flex-1 bg-secondary/10 hover:bg-secondary/20 transition-all rounded-t" style={{ height: `${h}%` }}></div>
              ))}
            </div>
          </div>
        </div>

        {/* Nasdaq Card */}
        <div className="p-6 rounded-xl bg-surface-container-lowest border border-outline-variant/15 flex flex-col justify-between">
          <div>
            <h3 className="text-on-surface-variant font-label text-xs uppercase tracking-widest">NASDAQ 100</h3>
            <p className="text-2xl font-bold font-headline mt-1">18,302.91</p>
            <p className="text-secondary font-bold mt-2 flex items-center gap-1">
              <ArrowUpRight className="w-4 h-4" />
              +0.82%
            </p>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant uppercase tracking-wider">Sentiment</span>
              <span className="text-secondary font-bold uppercase tracking-wider">Strong Bullish</span>
            </div>
            <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-4/5"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Market Assets (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-headline text-on-surface">Key Institutional Assets</h2>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 rounded-lg bg-surface-container-high text-xs font-bold text-on-surface hover:bg-surface-container-highest transition-colors">Equities</button>
              <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">Fixed Income</button>
              <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">Crypto</button>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-2xl border border-outline-variant/15">
            <div className="grid grid-cols-12 px-6 py-4 border-b border-outline-variant/10 text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
              <div className="col-span-4">Asset</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Change</div>
              <div className="col-span-3 text-center">Trend (24H)</div>
              <div className="col-span-1"></div>
            </div>

            {/* Asset Rows */}
            <div className="divide-y divide-outline-variant/5">
              {displayTickers.map(ticker => {
                const isPositive = ticker.change >= 0;
                const colorClass = isPositive ? 'text-secondary' : 'text-error';
                const strokeColor = isPositive ? '#66dd8b' : '#ffb4ab';
                const glowClass = isPositive ? 'sparkline-glow' : 'sparkline-glow-error';
                const isSelected = ticker.symbol === selectedSymbol;
                
                return (
                  <div 
                    key={ticker.symbol} 
                    onClick={() => setSelectedSymbol(ticker.symbol)}
                    className={`grid grid-cols-12 px-6 py-5 items-center hover:bg-surface-container-low transition-colors group cursor-pointer ${isSelected ? 'bg-surface-container-low border-l-2 border-primary' : ''}`}
                  >
                    <div className="col-span-4 flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-[#1c1f29] flex items-center justify-center font-bold text-primary">
                        {ticker.symbol.replace('-USD', '')}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{ticker.name}</p>
                        <p className="text-[0.65rem] text-on-surface-variant uppercase tracking-wider">
                          {ticker.symbol === 'BTC-USD' ? 'Digital Asset · Sovereign' : 'Equities · Large Cap'}
                        </p>
                      </div>
                    </div>
                    <div className="col-span-2 text-right font-headline font-bold">
                      ${ticker.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </div>
                    <div className={`col-span-2 text-right font-bold ${colorClass}`}>
                      {isPositive ? '+' : ''}{ticker.changePercent.toFixed(2)}%
                    </div>
                    <div className="col-span-3 px-4">
                      <Sparkline 
                        data={historicalData[ticker.symbol] || []} 
                        color={strokeColor} 
                        className={glowClass}
                      />
                    </div>
                    <div className="col-span-1 text-right">
                      <button className="text-on-surface-variant hover:text-primary transition-colors">
                        <MoreVertical className="w-5 h-5 inline-block" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Chart for Selected Ticker */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 p-6 shadow-2xl mt-6">
             <Chart data={historicalData[selectedSymbol] || []} ticker={selectedTicker} />
          </div>

          {/* Market Intelligence News Feed */}
          <div className="pt-4">
            <h2 className="text-xl font-bold font-headline text-on-surface mb-6 flex items-center gap-3">
              <Newspaper className="w-6 h-6 text-primary" />
              Market Intelligence
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {news.map((item, i) => (
                <div key={item.id} className={`bg-surface-container-lowest p-5 rounded-xl border-l-2 flex gap-4 ${i === 0 ? 'border-primary/40' : 'border-outline-variant/20'}`}>
                  <div className="flex-shrink-0 w-20 h-20 rounded overflow-hidden bg-surface-container-high">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <span className="text-[0.65rem] text-primary font-bold uppercase tracking-widest">{item.category}</span>
                    <h4 className="font-bold text-sm leading-tight mt-1 mb-2">{item.title}</h4>
                    <p className="text-xs text-on-surface-variant">{item.time} · {item.source}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar Alerts (4 cols) */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-surface-container p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-primary/5 blur-3xl rounded-full"></div>
            <h2 className="text-lg font-bold font-headline text-on-surface mb-6 flex items-center gap-2">
              <BellRing className="w-5 h-5 text-primary fill-primary/20" />
              Portfolio Alerts
            </h2>
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <div className="text-xs text-on-surface-variant text-center py-4">No active alerts.</div>
              ) : (
                alerts.map((alert, i) => (
                  <div key={alert.id} className={`bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 ${i > 0 ? 'opacity-70' : ''}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`text-[0.6rem] px-2 py-0.5 rounded font-bold uppercase tracking-tighter ${alert.type.includes('Price') ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                        {alert.type}
                      </span>
                      <span className="text-[0.6rem] text-on-surface-variant">Active</span>
                    </div>
                    <p className="text-sm font-bold text-on-surface">{alert.asset} Alert</p>
                    <p className="text-xs text-on-surface-variant mt-1">{alert.condition} {alert.value}</p>
                  </div>
                ))
              )}
            </div>
            <button className="w-full mt-6 py-2 text-xs font-bold text-primary uppercase tracking-widest hover:text-primary-container transition-colors">Clear All History</button>
          </div>

          {/* Sentiment Card */}
          <div className="bg-gradient-to-br from-surface-container-low to-surface-container p-6 rounded-2xl border border-outline-variant/15">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-4">Market Mood Indicator</h3>
            <div className="flex items-center justify-center py-6">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-container-highest" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-secondary" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="100" strokeWidth="8"></circle>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold font-headline">72</span>
                  <span className="text-[0.5rem] uppercase tracking-widest text-on-surface-variant">Greed</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-on-surface-variant leading-relaxed px-4">Current market conditions suggest high investor confidence with sustained capital inflows into risk-on assets.</p>
          </div>

          {/* Institutional CTA */}
          <div className="p-6 rounded-2xl bg-primary text-on-primary relative overflow-hidden group cursor-pointer shadow-[0_24px_48px_rgba(242,202,80,0.1)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-on-primary/10 -mr-16 -mt-16 rounded-full blur-2xl group-hover:bg-on-primary/20 transition-all"></div>
            <h3 className="font-bold font-headline text-lg relative z-10">Premium Advisory</h3>
            <p className="text-xs opacity-80 mt-2 relative z-10 leading-snug">Connect with your dedicated Tier 1 asset manager for personalized rebalancing strategies.</p>
            <div className="mt-6 flex items-center gap-2 font-bold text-xs uppercase tracking-widest relative z-10">
              Book Session
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
