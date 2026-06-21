import React, { useState } from 'react';
import { Zap, Lock, User, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { User as UserType } from '../types';

export default function LoginPage() {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await api.login(username, password) as UserType;
      login(user);
    } catch {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  const demoUsers = [
    { label: 'Admin', username: 'admin', password: 'admin123', color: 'text-primary-400', bg: 'bg-primary-500/10 border-primary-500/20 hover:bg-primary-500/20' },
    { label: 'Hospital', username: 'city_hospital', password: 'hospital123', color: 'text-accent-400', bg: 'bg-accent-500/10 border-accent-500/20 hover:bg-accent-500/20' },
    { label: 'Supplier', username: 'medisupply', password: 'supplier123', color: 'text-warn-400', bg: 'bg-warn-500/10 border-warn-500/20 hover:bg-warn-500/20' },
  ];

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center p-4">
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary-600/20 border border-primary-500/30 mb-4 glow-blue">
            <Zap size={32} className="text-primary-400" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">MediDrone</h1>
          <p className="text-slate-500 text-sm mt-1">Aerial Medical Logistics Platform</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label">Username</label>
              <div className="relative">
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  className="input pl-9"
                  placeholder="Enter username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type={showPw ? 'text' : 'password'}
                  className="input pl-9 pr-10"
                  placeholder="Enter password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-danger-500/10 border border-danger-500/20 text-danger-400 text-sm">
                <AlertCircle size={15} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary-600 hover:bg-primary-500 disabled:opacity-50 text-white font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : null}
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6">
            <p className="text-xs text-slate-500 text-center mb-3 uppercase tracking-wider">Quick Demo Access</p>
            <div className="grid grid-cols-3 gap-2">
              {demoUsers.map(u => (
                <button
                  key={u.label}
                  onClick={() => { setUsername(u.username); setPassword(u.password); }}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all duration-200 ${u.color} ${u.bg}`}
                >
                  {u.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          © 2024 MediDrone Systems. All rights reserved.
        </p>
      </div>
    </div>
  );
}
