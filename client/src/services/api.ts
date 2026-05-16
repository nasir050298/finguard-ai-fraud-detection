export const API_BASE = '/api';

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Invalid login credentials');
  return res.json();
}

export async function analyzeTransaction(payload: { amount: string; location: string; merchant: string; behavior: string }) {
  const res = await fetch(`${API_BASE}/fraud/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Fraud analysis failed');
  return res.json();
}
