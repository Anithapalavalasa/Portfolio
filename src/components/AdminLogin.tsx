'use strict';
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Terminal, ShieldAlert, KeyRound, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AdminLogin() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Password correct! Refresh the server component state
        router.refresh();
      } else {
        setError(data.error || 'Access denied.');
      }
    } catch (err) {
      setError('Connection failure.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center items-center min-h-screen bg-zinc-950 p-4 relative">
      {/* Background glow */}
      <div className="absolute w-[300px] h-[300px] rounded-full bg-accent/5 blur-[80px] pointer-events-none" />

      {/* Back button */}
      <Link
        href="/"
        className="absolute top-8 left-8 inline-flex items-center gap-2 text-xs font-mono text-zinc-500 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Website
      </Link>

      <div className="w-full max-w-sm glass-card p-6 sm:p-8 rounded-2xl space-y-6 relative z-10">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-accent/15 border border-accent/20 flex items-center justify-center text-accent mx-auto">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Admin Authentication</h1>
            <p className="text-[10px] font-mono text-zinc-500">SECURE CONSOLE GATEWAY</p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="pass" className="text-[10px] font-mono text-zinc-400">Security Access Key</label>
            <input
              id="pass"
              type="password"
              placeholder="••••••••••••"
              required
              className="w-full bg-zinc-900 border border-zinc-800 text-white rounded-xl px-4 py-3 text-xs outline-none focus:border-accent/40 transition-colors text-center font-mono placeholder:text-zinc-700"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <div className="text-[10px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-3 py-2 rounded-lg flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-hover disabled:bg-zinc-900 disabled:text-zinc-650 text-white font-bold text-xs py-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            {loading ? (
              <>
                <Terminal className="w-3.5 h-3.5 animate-spin" /> Verifying Access...
              </>
            ) : (
              'Unlock Dashboard Console'
            )}
          </button>
        </form>

        {/* Footer help */}
        <p className="text-[9px] text-center text-zinc-600 font-mono">
          Default key is <code className="bg-zinc-900 text-zinc-400 px-1 py-0.5 rounded">admin123</code>. Modify key inside settings panel after login.
        </p>
      </div>
    </div>
  );
}
