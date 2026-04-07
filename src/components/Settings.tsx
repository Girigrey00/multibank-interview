import React from 'react';
import { User, Shield, Key, Bell, CreditCard, ChevronRight, LogOut } from 'lucide-react';

interface SettingsProps {
  onLogout?: () => void;
}

export function Settings({ onLogout }: SettingsProps) {
  return (
    <div className="flex-1 ml-0 md:ml-64 p-8 bg-background overflow-y-auto h-[calc(100vh-4rem)]">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Settings & Preferences</h1>
        <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Manage Your Institutional Account</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Settings Navigation */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { icon: User, label: 'Profile & Account', active: true },
            { icon: Shield, label: 'Security & Privacy', active: false },
            { icon: Key, label: 'API Keys', active: false },
            { icon: Bell, label: 'Notifications', active: false },
            { icon: CreditCard, label: 'Billing & Tier', active: false },
          ].map((item, i) => (
            <button 
              key={i} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${item.active ? 'bg-primary/10 text-primary' : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'}`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
          
          <div className="pt-8 mt-8 border-t border-outline-variant/10">
            <button 
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold text-error hover:bg-error/10 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-9 space-y-8">
          {/* Profile Section */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10">
              <h2 className="text-lg font-bold font-headline text-on-surface">Profile Information</h2>
              <p className="text-sm text-on-surface-variant mt-1">Update your account details and public profile.</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-surface-container-high flex items-center justify-center border-2 border-outline-variant/20">
                  <User className="w-10 h-10 text-on-surface-variant" />
                </div>
                <div>
                  <button className="px-4 py-2 bg-surface-container-low hover:bg-surface-container-high text-on-surface text-sm font-bold rounded-lg transition-colors">Change Avatar</button>
                  <p className="text-xs text-on-surface-variant mt-2">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">First Name</label>
                  <input type="text" defaultValue="Alexander" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Last Name</label>
                  <input type="text" defaultValue="Sterling" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Email Address</label>
                  <input type="email" defaultValue="a.sterling@sovereign-vault.com" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Institutional Affiliation</label>
                  <input type="text" defaultValue="Sterling Capital Management LLC" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              
              <div className="pt-4 flex justify-end">
                <button className="px-6 py-2 bg-primary text-on-primary font-bold rounded-lg hover:bg-primary/90 transition-colors">Save Changes</button>
              </div>
            </div>
          </div>

          {/* API Keys Section (Preview) */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-bold font-headline text-on-surface">API Access</h2>
                <p className="text-sm text-on-surface-variant mt-1">Manage keys for programmatic access to Sovereign Vault.</p>
              </div>
              <button className="px-4 py-2 bg-surface-container-low hover:bg-surface-container-high text-on-surface text-sm font-bold rounded-lg transition-colors">Generate New Key</button>
            </div>
            <div className="p-6">
              <div className="bg-surface-container-low rounded-lg p-4 flex justify-between items-center border border-outline-variant/10">
                <div>
                  <p className="font-bold text-on-surface">Production Trading Key</p>
                  <p className="text-xs text-on-surface-variant font-mono mt-1">sk_live_••••••••••••••••••••••••8f92</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-on-surface-variant">Created Oct 12, 2023</span>
                  <button className="text-primary hover:text-primary-container text-sm font-bold transition-colors">Reveal</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
