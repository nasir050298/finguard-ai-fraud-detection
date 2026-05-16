import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { io } from 'socket.io-client';
import { Activity, AlertTriangle, BrainCircuit, CreditCard, Landmark, ShieldAlert, Sparkles, WalletCards } from 'lucide-react';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { cases, fraudTrend, metrics } from '../data/mock';
import { analyzeTransaction } from '../services/api';

export default function Dashboard({ user }: { user: any }) {
  const [alert, setAlert] = useState('Risk engine online. Monitoring high-value transactions.');
  const [amount, setAmount] = useState('4820');
  const [location, setLocation] = useState('New device login from Singapore, card registered in Bangladesh');
  const [merchant, setMerchant] = useState('Unknown electronics reseller');
  const [behavior, setBehavior] = useState('12 transactions attempted within 4 minutes after a password reset.');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const socket = io('http://localhost:5000');
    socket.on('fraud-alert', (msg) => setAlert(msg.message));
    return () => { socket.disconnect(); };
  }, []);

  async function runAnalysis() {
    const data = await analyzeTransaction({ amount, location, merchant, behavior });
    setResult(data.analysis);
  }

  return (
    <div>
      <header className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <p className="badge">FINANCE AI / FRAUD INTELLIGENCE</p>
          <h1 className="mt-4 text-4xl font-black text-white lg:text-5xl">Financial Risk Command Center</h1>
          <p className="mt-3 text-slate-400">Welcome back, {user?.name}. AI risk monitors are scoring transactions, customer behavior, and AML signals in real time.</p>
        </div>
        <div className="card flex items-center gap-4 p-4">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-400/20 text-red-200"><ShieldAlert/></div>
          <div>
            <p className="text-xs text-slate-400">Realtime Fraud Alert</p>
            <p className="max-w-md text-sm font-semibold text-white">{alert}</p>
          </div>
        </div>
      </header>

      <section className="mb-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((m, i) => <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * .08 }} key={m.label} className="card">
          <p className="text-sm text-slate-400">{m.label}</p>
          <div className="mt-3 flex items-end justify-between"><h3 className="text-4xl font-black text-white">{m.value}</h3><span className={m.tone}>{m.change}</span></div>
        </motion.div>)}
      </section>

      <section className="mb-8 grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <div className="card">
          <div className="mb-6 flex items-center gap-3"><Activity className="text-emerald-300"/><h2 className="text-xl font-bold text-white">Fraud Activity Trend</h2></div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={fraudTrend}>
                <defs>
                  <linearGradient id="fraud" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.45}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                  <linearGradient id="aml" x1="0" x2="0" y1="0" y2="1"><stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4}/><stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/></linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.12)"/>
                <XAxis dataKey="day" stroke="#94a3b8"/>
                <YAxis stroke="#94a3b8"/>
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(16,185,129,.22)', borderRadius: 16 }}/>
                <Area dataKey="cards" stroke="#10b981" fill="url(#fraud)" strokeWidth={3}/>
                <Area dataKey="aml" stroke="#f59e0b" fill="url(#aml)" strokeWidth={3}/>
                <Area dataKey="transfer" stroke="#22d3ee" fill="rgba(34,211,238,.08)" strokeWidth={3}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card fin-grid">
          <div className="relative z-10">
            <div className="mb-6 flex items-center gap-3"><BrainCircuit className="text-amber-300"/><h2 className="text-xl font-bold text-white">AI Transaction Analyzer</h2></div>
            <label className="mb-2 block text-sm text-slate-300">Transaction Amount</label>
            <input className="input" value={amount} onChange={e => setAmount(e.target.value)} />
            <label className="mb-2 mt-4 block text-sm text-slate-300">Location / Device Signal</label>
            <input className="input" value={location} onChange={e => setLocation(e.target.value)} />
            <label className="mb-2 mt-4 block text-sm text-slate-300">Merchant</label>
            <input className="input" value={merchant} onChange={e => setMerchant(e.target.value)} />
            <label className="mb-2 mt-4 block text-sm text-slate-300">Behavior Pattern</label>
            <textarea className="input min-h-24" value={behavior} onChange={e => setBehavior(e.target.value)} />
            <button onClick={runAnalysis} className="btn mt-4 flex w-full items-center justify-center gap-2"><Sparkles size={18}/> Run Fraud Analysis</button>
            {result && <div className="mt-5 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 p-5">
              <p className="text-sm text-slate-300">Fraud Probability</p>
              <h3 className="text-5xl font-black text-emerald-300">{result.fraudProbability}%</h3>
              <p className="mt-3 font-semibold text-white">{result.pattern}</p>
              <p className="mt-2 text-sm text-slate-300">{result.recommendation}</p>
            </div>}
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
        <div className="card">
          <h2 className="mb-6 text-xl font-bold text-white">Risk Distribution</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={[{ name: 'Card Fraud', value: 38 }, { name: 'Transfers', value: 26 }, { name: 'AML', value: 21 }, { name: 'Credit Risk', value: 15 }]} dataKey="value" innerRadius={60} outerRadius={100} paddingAngle={5}>
                  {['#10b981', '#22d3ee', '#f59e0b', '#ef4444'].map(c => <Cell key={c} fill={c}/>) }
                </Pie>
                <Tooltip contentStyle={{ background: '#020617', border: '1px solid rgba(16,185,129,.22)', borderRadius: 16 }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="mb-5 flex items-center gap-3"><WalletCards className="text-emerald-300"/><h2 className="text-xl font-bold text-white">Open Fraud Cases</h2></div>
          <div className="overflow-hidden rounded-2xl border border-emerald-400/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/80 text-slate-400"><tr><th className="p-4">Case ID</th><th>Type</th><th>Customer</th><th>Amount</th><th>Risk</th><th>Status</th></tr></thead>
              <tbody>{cases.map(c => <tr key={c.id} className="border-t border-emerald-400/10"><td className="p-4 font-semibold text-white">{c.id}</td><td>{c.type}</td><td className="text-cyan-200">{c.customer}</td><td className="text-amber-200">{c.amount}</td><td><span className="badge">{c.risk}</span></td><td>{c.status}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        {[
          ['AML Monitoring', 'Watchlist signals, structuring patterns, and suspicious transfer chains.', Landmark],
          ['Payment Velocity', 'Real-time checks for repeated attempts, micro-charges, and merchant anomalies.', CreditCard],
          ['Investigation Queue', 'Fraud case triage with risk labels, recommendations, and audit notes.', AlertTriangle]
        ].map(([title, text, Icon]: any) => <div className="card" key={title}><Icon className="mb-4 text-amber-300"/><h3 className="text-lg font-bold text-white">{title}</h3><p className="mt-2 text-sm text-slate-400">{text}</p></div>)}
      </section>
    </div>
  );
}
