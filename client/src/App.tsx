import { useState } from 'react';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import { Layout } from './components/Layout';

export default function App() {
  const [user, setUser] = useState<any>(() => {
    try { return JSON.parse(localStorage.getItem('finguard_user') || 'null'); } catch { return null; }
  });

  if (!user) return <Login onLogin={setUser} />;

  return (
    <Layout user={user} onLogout={() => { localStorage.removeItem('finguard_user'); setUser(null); }}>
      <Dashboard user={user} />
    </Layout>
  );
}
