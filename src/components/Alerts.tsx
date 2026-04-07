import React, { useState, useEffect } from 'react';
import { BellRing, Plus, Settings2, MoreVertical, CheckCircle2, AlertTriangle, Trash2 } from 'lucide-react';

interface Alert {
  id: string;
  asset: string;
  condition: string;
  value: string;
  type: string;
  status: string;
}

export function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isCreating, setIsCreating] = useState(false);
  const [newAlert, setNewAlert] = useState({
    asset: 'AAPL',
    condition: 'Price drops below',
    value: '',
    type: 'Price Alert'
  });

  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      const res = await fetch('/api/alerts');
      if (res.ok) {
        const data = await res.json();
        setAlerts(data);
      }
    } catch (err) {
      console.error('Failed to fetch alerts', err);
    } finally {
      setIsLoading(false);
    }
  };

  const createAlert = async () => {
    if (!newAlert.value) return;
    try {
      const res = await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newAlert)
      });
      if (res.ok) {
        const data = await res.json();
        setAlerts([...alerts, data]);
        setIsCreating(false);
        setNewAlert({ ...newAlert, value: '' });
      }
    } catch (err) {
      console.error('Failed to create alert', err);
    }
  };

  const deleteAlert = async (id: string) => {
    try {
      const res = await fetch(`/api/alerts/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setAlerts(alerts.filter(a => a.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete alert', err);
    }
  };

  return (
    <div className="flex-1 ml-0 md:ml-64 p-8 bg-background overflow-y-auto h-[calc(100vh-4rem)]">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-extrabold font-headline tracking-tight text-on-surface">Alerts & Triggers</h1>
          <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Manage Automated Notifications</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Alert
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {isCreating && (
            <div className="bg-surface-container-lowest rounded-xl border border-primary/30 overflow-hidden p-6">
              <h2 className="text-lg font-bold font-headline text-on-surface mb-4">Create New Alert</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Asset</label>
                  <select 
                    value={newAlert.asset}
                    onChange={(e) => setNewAlert({...newAlert, asset: e.target.value})}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="AAPL">AAPL</option>
                    <option value="TSLA">TSLA</option>
                    <option value="BTC-USD">BTC-USD</option>
                    <option value="GOOGL">GOOGL</option>
                    <option value="MSFT">MSFT</option>
                    <option value="Portfolio">Portfolio</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Condition</label>
                  <select 
                    value={newAlert.condition}
                    onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="Price drops below">Price drops below</option>
                    <option value="Price exceeds">Price exceeds</option>
                    <option value="Volatility exceeds">Volatility exceeds</option>
                    <option value="Total value drops below">Total value drops below</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Value</label>
                  <input 
                    type="text" 
                    placeholder="e.g. $150.00 or 5%"
                    value={newAlert.value}
                    onChange={(e) => setNewAlert({...newAlert, value: e.target.value})}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2 text-on-surface focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button 
                  onClick={() => setIsCreating(false)}
                  className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={createAlert}
                  disabled={!newAlert.value}
                  className="px-4 py-2 bg-primary text-on-primary rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  Save Alert
                </button>
              </div>
            </div>
          )}

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
              <h2 className="text-xl font-bold font-headline text-on-surface flex items-center gap-2">
                <BellRing className="w-5 h-5 text-primary" />
                Active Triggers
              </h2>
              <button className="text-on-surface-variant hover:text-primary transition-colors">
                <Settings2 className="w-5 h-5" />
              </button>
            </div>
            
            <div className="divide-y divide-outline-variant/5">
              {isLoading ? (
                <div className="p-6 text-center text-on-surface-variant text-sm">Loading alerts...</div>
              ) : alerts.length === 0 ? (
                <div className="p-6 text-center text-on-surface-variant text-sm">No active alerts.</div>
              ) : (
                alerts.map((alert) => (
                  <div key={alert.id} className="p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded bg-surface-container-high flex items-center justify-center">
                        <BellRing className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-on-surface">{alert.asset}</span>
                          <span className="text-xs text-on-surface-variant px-2 py-0.5 bg-surface-container-highest rounded">{alert.type}</span>
                        </div>
                        <p className="text-sm text-on-surface-variant mt-1">
                          {alert.condition} <span className="font-bold text-on-surface">{alert.value}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-secondary"></span>
                        <span className="text-xs font-bold text-secondary uppercase tracking-widest">{alert.status}</span>
                      </div>
                      <button 
                        onClick={() => deleteAlert(alert.id)}
                        className="text-on-surface-variant hover:text-error transition-colors opacity-0 group-hover:opacity-100"
                        title="Delete Alert"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden">
            <div className="p-6 border-b border-outline-variant/10">
              <h2 className="text-lg font-bold font-headline text-on-surface">Recent History</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="relative pl-6 border-l-2 border-outline-variant/20 space-y-8">
                <div className="relative">
                  <div className="absolute -left-[31px] bg-surface-container-lowest p-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                  </div>
                  <p className="text-xs text-on-surface-variant mb-1">Today, 10:42 AM</p>
                  <p className="text-sm font-bold text-on-surface">NVDA Price Target Met</p>
                  <p className="text-xs text-on-surface-variant mt-1">NVDA reached $850.00. Automatic sell order executed.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] bg-surface-container-lowest p-1 rounded-full">
                    <AlertTriangle className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-xs text-on-surface-variant mb-1">Yesterday, 09:15 AM</p>
                  <p className="text-sm font-bold text-on-surface">Gold Volatility Alert</p>
                  <p className="text-xs text-on-surface-variant mt-1">Gold exceeded 2% volatility threshold within 1 hour.</p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] bg-surface-container-lowest p-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4 text-secondary" />
                  </div>
                  <p className="text-xs text-on-surface-variant mb-1">Oct 24, 14:30 PM</p>
                  <p className="text-sm font-bold text-on-surface">AAPL Price Target Met</p>
                  <p className="text-xs text-on-surface-variant mt-1">AAPL dropped below $170.00. Notification sent to mobile.</p>
                </div>
              </div>
              <button className="w-full py-2 text-xs font-bold text-primary uppercase tracking-widest hover:text-primary-container transition-colors">View Full Log</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
