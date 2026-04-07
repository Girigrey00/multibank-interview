import React from 'react';
import { LineChart, Briefcase, Newspaper, BellRing, Settings, Zap, Building2 } from 'lucide-react';

interface SideNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export function SideNav({ currentTab, setCurrentTab }: SideNavProps) {
  const getTabClass = (tabName: string) => {
    const baseClass = "flex items-center gap-4 px-4 py-3 font-headline uppercase text-[0.75rem] tracking-[0.05em] transition-all hover:translate-x-1 duration-200 w-full text-left ";
    if (currentTab === tabName) {
      return baseClass + "text-primary bg-gradient-to-r from-primary-container/10 to-transparent border-r-2 border-primary";
    }
    return baseClass + "text-on-surface-variant hover:bg-surface-container-low hover:text-primary";
  };

  return (
    <aside className="hidden md:flex flex-col h-[calc(100vh-4rem)] w-64 fixed left-0 bg-[#0a0e17]/90 backdrop-blur-xl border-r border-outline-variant/15 py-6 space-y-4">
      <div className="px-6 mb-8">
        <div className="flex items-center gap-3 p-3 bg-surface-container-low rounded-xl">
          <div className="w-10 h-10 bg-primary/10 rounded flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-primary font-bold text-xs uppercase tracking-[0.05em] font-headline">Institutional</p>
            <p className="text-on-surface-variant text-[0.65rem] uppercase tracking-wider">Verified Tier 1</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        <button onClick={() => setCurrentTab('market')} className={getTabClass('market')}>
          <LineChart className="w-5 h-5" />
          <span>Market</span>
        </button>
        <button onClick={() => setCurrentTab('portfolio')} className={getTabClass('portfolio')}>
          <Briefcase className="w-5 h-5" />
          <span>Portfolio</span>
        </button>
        <button onClick={() => setCurrentTab('news')} className={getTabClass('news')}>
          <Newspaper className="w-5 h-5" />
          <span>News</span>
        </button>
        <button onClick={() => setCurrentTab('alerts')} className={getTabClass('alerts')}>
          <BellRing className="w-5 h-5" />
          <span>Alerts</span>
        </button>
        <button onClick={() => setCurrentTab('settings')} className={getTabClass('settings')}>
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </nav>
      <div className="px-6 mt-auto">
        <button className="w-full bg-primary text-on-primary py-3 px-4 rounded-lg font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          <Zap className="w-4 h-4" />
          Execute Trade
        </button>
      </div>
    </aside>
  );
}
