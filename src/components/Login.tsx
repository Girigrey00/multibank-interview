import React, { useState } from 'react';
import { Shield, KeyRound, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-secondary/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-surface-container-low border border-outline-variant/20 mb-6 relative group">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <Shield className="w-8 h-8 text-primary relative z-10" />
          </div>
          <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">Sovereign Vault</h1>
          <p className="text-on-surface-variant font-label text-sm uppercase tracking-[0.05em] mt-2">Institutional Trading Platform</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/15 p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary"></div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg pl-4 pr-10 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors" 
                  placeholder="name@institution.com"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Password</label>
                <a href="#" className="text-xs font-bold text-primary hover:text-primary-container transition-colors">Forgot?</a>
              </div>
              <div className="relative">
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg pl-4 pr-10 py-3 text-on-surface focus:outline-none focus:border-primary transition-colors" 
                  placeholder="••••••••"
                />
                <KeyRound className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-on-surface-variant/50" />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isLoading || !email || !password}
              className="w-full py-3 bg-primary text-on-primary rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isLoading ? 'Authenticating...' : 'Secure Sign In'}
              {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>
        </div>
        
        <p className="text-center text-xs text-on-surface-variant mt-8">
          By signing in, you agree to our <a href="#" className="text-primary hover:underline">Terms of Service</a> and <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}
