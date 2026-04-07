import React, { useState } from 'react';
import { TopNav } from './components/TopNav';
import { SideNav } from './components/SideNav';
import { Dashboard } from './components/Dashboard';
import { Portfolio } from './components/Portfolio';
import { News } from './components/News';
import { Alerts } from './components/Alerts';
import { Settings } from './components/Settings';
import { Login } from './components/Login';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentTab, setCurrentTab] = useState('market');

  if (!isAuthenticated) {
    return <Login onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'market': return <Dashboard />;
      case 'portfolio': return <Portfolio />;
      case 'news': return <News />;
      case 'alerts': return <Alerts />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-surface font-body selection:bg-primary selection:text-on-primary">
      <TopNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <div className="flex flex-1 pt-16">
        <SideNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
        {renderContent()}
      </div>
      
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-secondary/5 blur-[100px] rounded-full"></div>
      </div>
    </div>
  );
}
