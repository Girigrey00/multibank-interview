import React from 'react';
import { Activity, Bell, Wallet, User } from 'lucide-react';

interface TopNavProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

export function TopNav({ currentTab, setCurrentTab }: TopNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f131c]/80 backdrop-blur-md shadow-[0_24px_48px_rgba(0,0,0,0.4)] h-16 flex justify-between items-center w-full px-8">
      <div className="flex items-center gap-8">
        <span className="text-xl font-bold tracking-[-0.02em] text-primary font-headline uppercase">Sovereign Vault</span>
        <div className="hidden md:flex space-x-6 items-center">
          <button 
            onClick={() => setCurrentTab('market')}
            className={`font-headline tracking-tight transition-colors duration-300 ${currentTab === 'market' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Market
          </button>
          <button 
            onClick={() => setCurrentTab('portfolio')}
            className={`font-headline tracking-tight transition-colors duration-300 ${currentTab === 'portfolio' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
          >
            Portfolio
          </button>
          <button 
            onClick={() => setCurrentTab('news')}
            className={`font-headline tracking-tight transition-colors duration-300 ${currentTab === 'news' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-primary'}`}
          >
            News
          </button>
        </div>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex space-x-4">
          <Activity className="w-5 h-5 text-primary cursor-pointer hover:scale-95 active:opacity-80 transition-all" />
          <Wallet className="w-5 h-5 text-primary cursor-pointer hover:scale-95 active:opacity-80 transition-all" />
          <div className="relative">
            <Bell className="w-5 h-5 text-primary cursor-pointer hover:scale-95 active:opacity-80 transition-all" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-secondary rounded-full"></span>
          </div>
        </div>
        <div className="h-8 w-8 rounded-full border border-primary/20 overflow-hidden bg-surface-container-high flex items-center justify-center">
          <User className="w-5 h-5 text-on-surface-variant" />
        </div>
      </div>
    </nav>
  );
}
