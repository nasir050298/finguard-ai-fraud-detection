import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

const users = [
  { id: 1, name: 'Nadia Rahman', email: 'admin@finguard.ai', password: 'password123', role: 'Admin' },
  { id: 2, name: 'Farhan Ahmed', email: 'analyst@finguard.ai', password: 'password123', role: 'Fraud Analyst' },
  { id: 3, name: 'Sarah Chen', email: 'manager@finguard.ai', password: 'password123', role: 'Risk Manager' }
];

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'FinGuard AI API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const { password: _, ...safeUser } = user;
  res.json({ token: `demo-token-${user.id}`, user: safeUser });
});

app.post('/api/fraud/analyze', (req, res) => {
  const { amount = '0', location = '', merchant = '', behavior = '' } = req.body || {};
  const n = Number(String(amount).replace(/[^0-9.]/g, '')) || 0;
  const text = `${location} ${merchant} ${behavior}`.toLowerCase();
  let score = 28;
  if (n > 1000) score += 12;
  if (n > 5000) score += 18;
  if (text.includes('new device') || text.includes('location mismatch') || text.includes('unknown')) score += 17;
  if (text.includes('password reset') || text.includes('multiple') || text.includes('attempted')) score += 16;
  if (text.includes('watchlist') || text.includes('aml') || text.includes('offshore')) score += 19;
  if (text.includes('velocity') || text.includes('minutes') || text.includes('card testing')) score += 14;
  score = Math.min(97, score + Math.floor(Math.random() * 7));

  const level = score >= 85 ? 'Critical' : score >= 70 ? 'High' : score >= 45 ? 'Medium' : 'Low';
  const pattern = score >= 85 ? 'Likely coordinated fraud pattern' : score >= 70 ? 'High-risk transaction behavior' : score >= 45 ? 'Suspicious deviation from normal profile' : 'Low-risk transaction pattern';
  const recommendation = score >= 85
    ? 'Freeze transaction, require step-up verification, and escalate to fraud investigation.'
    : score >= 70
      ? 'Hold for manual review and verify customer identity before settlement.'
      : score >= 45
        ? 'Send secondary verification and monitor related payment activity.'
        : 'Approve with passive monitoring.';

  res.json({
    analysis: {
      fraudProbability: score,
      riskLevel: level,
      pattern,
      recommendation,
      signals: ['Amount profile', 'Device/location behavior', 'Merchant risk', 'Velocity pattern']
    }
  });
});

const alerts = [
  'Critical: card-testing pattern detected across 11 micro-transactions.',
  'High-value transfer paused for AML review: $18,900.',
  'Velocity spike detected: 7 payment attempts in 3 minutes.',
  'New device + new country login before large transaction.',
  'Merchant risk score increased after chargeback cluster.'
];

io.on('connection', socket => {
  socket.emit('fraud-alert', { message: 'Realtime fraud stream connected.' });
});

setInterval(() => {
  io.emit('fraud-alert', { message: alerts[Math.floor(Math.random() * alerts.length)] });
}, 8500);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`FinGuard AI API running at http://localhost:${PORT}`));
