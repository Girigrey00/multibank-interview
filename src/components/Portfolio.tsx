import React from 'react';
import { Briefcase, ArrowUpRight, ArrowDownRight, DollarSign, PieChart, Activity } from 'lucide-react';

export function Portfolio() {
  return (
    <div className="flex-1 ml-0 md:ml-64 p-8 bg-background overflow-y-auto h-[calc(100vh-4rem)]">
      <header className="mb-10">
        <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Portfolio Overview</h1>
        <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Institutional Holdings & Performance</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <DollarSign className="w-16 h-16 text-primary" />
          </div>
          <h3 className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-2">Total Balance</h3>
          <p className="text-4xl font-bold font-headline text-on-surface">$12,450,230.50</p>
          <div className="mt-4 flex items-center gap-2 text-secondary font-bold">
            <ArrowUpRight className="w-4 h-4" />
            <span>+$142,300.00 (1.15%)</span>
            <span className="text-on-surface-variant text-xs font-normal ml-2">Today</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Activity className="w-16 h-16 text-primary" />
          </div>
          <h3 className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-2">Unrealized P&L</h3>
          <p className="text-3xl font-bold font-headline text-secondary">+$850,420.75</p>
          <div className="mt-4 flex items-center gap-2 text-secondary font-bold">
            <ArrowUpRight className="w-4 h-4" />
            <span>+7.32%</span>
            <span className="text-on-surface-variant text-xs font-normal ml-2">All Time</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <PieChart className="w-16 h-16 text-primary" />
          </div>
          <h3 className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-2">Buying Power</h3>
          <p className="text-3xl font-bold font-headline text-on-surface">$3,200,000.00</p>
          <div className="mt-4 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[25%]"></div>
          </div>
          <p className="text-xs text-on-surface-variant mt-2">25% of total equity available</p>
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
        <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
          <h2 className="text-xl font-bold font-headline text-on-surface flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            Current Holdings
          </h2>
          <button className="text-xs font-bold text-primary uppercase tracking-widest hover:text-primary-container transition-colors">
            Download Report
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-[0.1em]">
                <th className="p-4 pl-6">Asset</th>
                <th className="p-4 text-right">Shares/Units</th>
                <th className="p-4 text-right">Avg Cost</th>
                <th className="p-4 text-right">Current Price</th>
                <th className="p-4 text-right">Total Value</th>
                <th className="p-4 pr-6 text-right">Total Return</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#1c1f29] flex items-center justify-center font-bold text-primary text-xs">AAPL</div>
                    <div>
                      <p className="font-bold text-on-surface">Apple Inc.</p>
                      <p className="text-[0.65rem] text-on-surface-variant uppercase tracking-wider">Equity</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right font-mono text-sm">15,000</td>
                <td className="p-4 text-right font-mono text-sm">$150.25</td>
                <td className="p-4 text-right font-mono text-sm">$173.50</td>
                <td className="p-4 text-right font-mono text-sm font-bold">$2,602,500.00</td>
                <td className="p-4 pr-6 text-right font-mono text-sm font-bold text-secondary">+$348,750.00 (+15.47%)</td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#1c1f29] flex items-center justify-center font-bold text-primary text-xs">TSLA</div>
                    <div>
                      <p className="font-bold text-on-surface">Tesla, Inc.</p>
                      <p className="text-[0.65rem] text-on-surface-variant uppercase tracking-wider">Equity</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right font-mono text-sm">8,500</td>
                <td className="p-4 text-right font-mono text-sm">$210.80</td>
                <td className="p-4 text-right font-mono text-sm">$195.20</td>
                <td className="p-4 text-right font-mono text-sm font-bold">$1,659,200.00</td>
                <td className="p-4 pr-6 text-right font-mono text-sm font-bold text-error">-$132,600.00 (-7.40%)</td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="p-4 pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[#1c1f29] flex items-center justify-center font-bold text-primary text-xs">BTC</div>
                    <div>
                      <p className="font-bold text-on-surface">Bitcoin</p>
                      <p className="text-[0.65rem] text-on-surface-variant uppercase tracking-wider">Crypto</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right font-mono text-sm">45.5</td>
                <td className="p-4 text-right font-mono text-sm">$42,000.00</td>
                <td className="p-4 text-right font-mono text-sm">$65,430.00</td>
                <td className="p-4 text-right font-mono text-sm font-bold">$2,977,065.00</td>
                <td className="p-4 pr-6 text-right font-mono text-sm font-bold text-secondary">+$1,066,065.00 (+55.78%)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
