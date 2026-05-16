import { useState } from 'react';
import { motion } from 'framer-motion';
import { LockKeyhole, Mail, Landmark, CreditCard, ShieldCheck, TrendingUp } from 'lucide-react';
import { login } from '../services/api';

export default function Login({ onLogin }: { onLogin: (u: any) => void }) {
  const [email, setEmail] = useState('admin@finguard.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      const data = await login(email, password);
      localStorage.setItem('finguard_user', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center p-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="grid w-full max-w-6xl gap-8 lg:grid-cols-[1.1fr_.9fr]">
        <div className="card fin-grid min-h-[620px] overflow-hidden">
          <div className="relative z-10">
            <span className="badge">FINTECH AI RISK PLATFORM</span>
            <h1 className="mt-8 max-w-3xl text-5xl font-black leading-tight text-white lg:text-7xl">Stop suspicious transactions before money moves.</h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300">FinGuard AI monitors payment behavior, AML signals, velocity spikes, card testing patterns, and customer risk using an AI-style fraud scoring workflow.</p>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ['Transaction AI', CreditCard],
                ['Risk Scoring', TrendingUp],
                ['Bank-grade Review', ShieldCheck]
              ].map(([t, Icon]: any) => <div key={t} className="rounded-3xl border border-emerald-400/15 bg-slate-900/70 p-5"><Icon className="mb-5 text-emerald-300"/><p className="font-semibold text-white">{t}</p><p className="mt-2 text-sm text-slate-400">Financial fraud intelligence demo module.</p></div>)}
            </div>
            <div className="ticker mt-10 rounded-3xl p-4 text-sm text-slate-300">
              <span className="text-emerald-300">●</span> Live risk feed: 14 card attempts blocked · 3 AML signals escalated · $82K suspicious volume under review
            </div>
          </div>
        </div>

        <form onSubmit={submit} className="card self-center">
          <div className="mb-8 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-emerald-400 text-slate-950 shadow-[0_0_38px_rgba(16,185,129,.35)]"><Landmark size={32}/></div>
            <h2 className="mt-5 text-3xl font-bold text-white">Risk Console Login</h2>
            <p className="mt-2 text-sm text-slate-400">Access the AI fraud detection command center.</p>
          </div>

          <label className="mb-2 block text-sm text-slate-300">Email</label>
          <div className="mb-4 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-slate-900/80 px-4 focus-within:border-emerald-300"><Mail className="text-emerald-300" size={18}/><input className="w-full bg-transparent py-3 outline-none" value={email} onChange={e => setEmail(e.target.value)} /></div>
          <label className="mb-2 block text-sm text-slate-300">Password</label>
          <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-slate-900/80 px-4 focus-within:border-emerald-300"><LockKeyhole className="text-emerald-300" size={18}/><input className="w-full bg-transparent py-3 outline-none" value={password} onChange={e => setPassword(e.target.value)} type="password" /></div>
          {error && <p className="mb-4 rounded-2xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{error}</p>}
          <button className="btn w-full">Enter FinGuard AI</button>
          <div className="mt-6 rounded-2xl bg-slate-900/70 p-4 text-sm text-slate-300">
            <p className="font-semibold text-white">Demo users</p>
            <p>admin@finguard.ai / password123</p>
            <p>analyst@finguard.ai / password123</p>
            <p>manager@finguard.ai / password123</p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
