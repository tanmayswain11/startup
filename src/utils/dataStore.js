const INITIAL_DATA = {
  rnd: [
    { id: 1, title: 'Quantum Computing', desc: 'Exploration of quantum algorithmic efficiency.', category: 'ALGORITHMS', date: '2026-03-01' }
  ],
  blogs: [
    { id: 1, title: 'Serverless in 2026', desc: 'Why edge nodes are winning.', author: 'Syncraxis Lead', date: '2026-03-24' }
  ],
  portfolio: [
    { id: 1, title: 'Global Logistics Hub', desc: 'IoT tracking for global trade.', client: 'GlobalFreight', status: 'LIVE' }
  ],
  clients: [
    { id: 1, title: 'Total Happy Clients', value: '150', unit: 'ENTITIES' },
    { id: 2, title: 'Success Rate', value: '99', unit: '%' }
  ],
  metrics: [
    { id: 1, title: 'Projects Shipped', value: '520', unit: 'SHIPPED' },
    { id: 2, title: 'Uptime', value: '99.9', unit: '%' }
  ],
  partners: [],
  feedback: [
    { id: 1, name: 'John Doe', role: 'CEO, Startup Inc', content: "Syncraxis is our go-to for complex engineering.", rating: 5 },
    { id: 2, name: 'Sarah Chen', role: 'CTO, Fintech Solutions', content: "The best tech partnership we've ever formed.", rating: 5 }
  ]
};

const STORE_KEY = 'syncraxis_db';

export const getData = () => {
  const stored = localStorage.getItem(STORE_KEY);
  return stored ? JSON.parse(stored) : INITIAL_DATA;
};

export const saveData = (data) => {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
  // Dispatch a custom event so other components know data changed
  window.dispatchEvent(new Event('ds_updated'));
};
