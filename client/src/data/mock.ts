export const metrics = [
  { label: 'Flagged Transactions', value: '143', change: '+16%', tone: 'text-red-300' },
  { label: 'Protected Volume', value: '$2.8M', change: '+24%', tone: 'text-emerald-300' },
  { label: 'Fraud Risk Index', value: '71%', change: 'Elevated', tone: 'text-amber-300' },
  { label: 'Verified Customers', value: '18.4K', change: 'Active', tone: 'text-cyan-300' }
];

export const fraudTrend = [
  { day: 'Mon', cards: 34, transfer: 19, aml: 12 },
  { day: 'Tue', cards: 42, transfer: 25, aml: 18 },
  { day: 'Wed', cards: 31, transfer: 36, aml: 22 },
  { day: 'Thu', cards: 58, transfer: 42, aml: 31 },
  { day: 'Fri', cards: 63, transfer: 55, aml: 40 },
  { day: 'Sat', cards: 47, transfer: 28, aml: 23 },
  { day: 'Sun', cards: 72, transfer: 49, aml: 37 }
];

export const cases = [
  { id: 'FRD-2026-041', type: 'Card Testing Pattern', customer: 'Amina Rahman', amount: '$4,820', risk: 'Critical', status: 'Frozen' },
  { id: 'FRD-2026-039', type: 'Location Mismatch', customer: 'Daniel Chen', amount: '$2,150', risk: 'High', status: 'Review' },
  { id: 'FRD-2026-034', type: 'Velocity Spike', customer: 'M. Hossain', amount: '$9,430', risk: 'High', status: 'Investigating' },
  { id: 'FRD-2026-028', type: 'AML Watchlist Signal', customer: 'Global Trade Ltd.', amount: '$18,900', risk: 'Medium', status: 'Escalated' }
];

export const modules = [
  'Fraud Analyzer','Transaction Monitor','Customer Risk','AML Watch','Case Reports','Credit Risk','Payment Flow','Risk Analytics','Audit Trail','AI Assistant'
];
