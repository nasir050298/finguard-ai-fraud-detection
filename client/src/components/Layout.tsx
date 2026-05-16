import { Landmark, BrainCircuit, Activity, UsersRound, ShieldAlert, FileText, CreditCard, GitBranch, BarChart3, ClipboardList, Bot, LogOut } from 'lucide-react';
import { modules } from '../data/mock';

const icons = [BrainCircuit, Activity, UsersRound, ShieldAlert, FileText, CreditCard, GitBranch, BarChart3, ClipboardList, Bot];

export function Layout({ children, user, onLogout }: { children: React.ReactNode; user: any; onLogout: () => void }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-80 border-r border-emerald-400/10 bg-slate-950/75 p-6 backdrop-blur-xl lg:block">
        <div className="mb-8 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-400 text-slate-950 shadow-[0_0_38px_rgba(16,185,129,.35)]">
            <Landmark />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">FinGuard AI</h1>
            <p className="text-xs text-emerald-200/80">Fraud Risk Command</p>
          </div>
        </div>

        <nav className="space-y-2">
          {modules.map((m, i) => {
            const Icon = icons[i];
            return <a key={m} className={`nav-item ${i === 0 ? 'nav-active' : ''}`} href="#"><Icon size={18} /><span>{m}</span></a>;
          })}
        </nav>

        <div className="mt-8 rounded-3xl border border-amber-400/20 bg-amber-400/10 p-4">
          <p className="text-xs uppercase tracking-[0.25em] text-amber-200">Secure session</p>
          <p className="mt-2 font-semibold text-white">{user?.name}</p>
          <p className="text-sm text-slate-400">{user?.role}</p>
          <button onClick={onLogout} className="mt-4 flex items-center gap-2 text-sm text-red-300"><LogOut size={16}/> Logout</button>
        </div>
      </aside>
      <main className="flex-1 p-5 lg:p-8">{children}</main>
    </div>
  );
}
