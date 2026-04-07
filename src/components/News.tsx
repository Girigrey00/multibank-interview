import React, { useState, useEffect } from 'react';
import { Newspaper, ExternalLink, Filter } from 'lucide-react';

interface NewsItem {
  id: string;
  category: string;
  title: string;
  source: string;
  time: string;
  image: string;
}

export function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (res.ok) {
          const data = await res.json();
          setNews(data);
        }
      } catch (err) {
        console.error('Failed to fetch news', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchNews();
  }, []);

  const featuredNews = news.length > 0 ? news[0] : null;
  const standardNews = news.length > 1 ? news.slice(1) : [];

  return (
    <div className="flex-1 ml-0 md:ml-64 p-8 bg-background overflow-y-auto h-[calc(100vh-4rem)]">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Market Intelligence</h1>
          <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Curated Financial News & Analysis</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-lg text-sm font-bold text-on-surface hover:bg-surface-container-high transition-colors">
          <Filter className="w-4 h-4" />
          Filter Feed
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Featured Article */}
          {featuredNews && (
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden group cursor-pointer">
              <div className="h-64 bg-surface-container-high relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] to-transparent z-10"></div>
                <img src={featuredNews.image} alt={featuredNews.title} className="absolute inset-0 w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute bottom-6 left-6 right-6 z-20">
                  <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded backdrop-blur-sm">{featuredNews.category}</span>
                  <h2 className="text-2xl font-bold font-headline text-on-surface mt-3 mb-2 group-hover:text-primary transition-colors">{featuredNews.title}</h2>
                  <p className="text-sm text-on-surface-variant line-clamp-2">Equities surged globally on Thursday after the latest US inflation report showed a more significant slowdown than economists had forecast, fueling hopes that central banks might begin cutting interest rates sooner.</p>
                </div>
              </div>
              <div className="px-6 py-4 flex justify-between items-center border-t border-outline-variant/10">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-surface-container-highest overflow-hidden">
                    <img src={`https://ui-avatars.com/api/?name=${featuredNews.source}&background=random`} alt={featuredNews.source} className="w-full h-full object-cover" />
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant">{featuredNews.source}</span>
                  <span className="text-xs text-on-surface-variant/50">• {featuredNews.time}</span>
                </div>
                <ExternalLink className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors" />
              </div>
            </div>
          )}

          {/* Standard Articles */}
          <div className="space-y-4">
            {isLoading ? (
              <div className="text-center py-8 text-on-surface-variant">Loading news...</div>
            ) : (
              standardNews.map((article) => (
                <div key={article.id} className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex gap-6 group cursor-pointer hover:border-primary/30 transition-colors">
                  <div className="flex-1">
                    <span className="text-[0.65rem] font-bold text-primary uppercase tracking-widest">{article.category}</span>
                    <h3 className="text-lg font-bold font-headline text-on-surface mt-1 mb-2 group-hover:text-primary transition-colors">{article.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-on-surface-variant">
                      <span className="font-bold">{article.source}</span>
                      <span>•</span>
                      <span>{article.time}</span>
                    </div>
                  </div>
                  <div className="hidden sm:block w-32 h-24 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          {/* Trending Topics */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15">
            <h3 className="text-sm font-bold font-headline uppercase tracking-widest text-on-surface mb-6">Trending Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['#InterestRates', '#ArtificialIntelligence', '#BitcoinETF', '#EnergyMarkets', '#EarningsSeason', '#SupplyChain'].map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-surface-container-low hover:bg-surface-container-high cursor-pointer transition-colors rounded-lg text-xs font-bold text-on-surface-variant">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Analyst Upgrades/Downgrades */}
          <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15">
            <h3 className="text-sm font-bold font-headline uppercase tracking-widest text-on-surface mb-6">Analyst Actions</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-outline-variant/10">
                <div>
                  <p className="font-bold text-on-surface">MSFT</p>
                  <p className="text-xs text-on-surface-variant">Morgan Stanley</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-2 py-0.5 rounded">Upgrade</p>
                  <p className="text-xs text-on-surface-variant mt-1">PT: $450</p>
                </div>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-outline-variant/10">
                <div>
                  <p className="font-bold text-on-surface">TSLA</p>
                  <p className="text-xs text-on-surface-variant">Goldman Sachs</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-error uppercase tracking-wider bg-error/10 px-2 py-0.5 rounded">Downgrade</p>
                  <p className="text-xs text-on-surface-variant mt-1">PT: $175</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold text-on-surface">NVDA</p>
                  <p className="text-xs text-on-surface-variant">Bank of America</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-2 py-0.5 rounded">Maintain Buy</p>
                  <p className="text-xs text-on-surface-variant mt-1">PT: $1,100</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
