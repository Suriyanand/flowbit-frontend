'use client';
import { useEffect, useState } from 'react';
import { Overview } from '@/components/Overview';
import { Charts } from '@/components/Charts';
import { InvoiceTable } from '@/components/InvoiceTable';

const API = process.env.NEXT_PUBLIC_API_BASE || '/api';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);
  const [trends, setTrends] = useState<any[]>([]);
  const [topVendors, setTopVendors] = useState<any[]>([]);
  const [categorySpend, setCategorySpend] = useState<any[]>([]);
  const [cashOutflow, setCashOutflow] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [q, setQ] = useState('');

  useEffect(() => {
    Promise.all([
      fetch(`${API}/stats`).then(r => r.json()),
      fetch(`${API}/invoice-trends`).then(r => r.json()),
      fetch(`${API}/vendors/top10`).then(r => r.json()),
      fetch(`${API}/category-spend`).then(r => r.json()),
      fetch(`${API}/cash-outflow`).then(r => r.json()),
      fetch(`${API}/invoices?limit=50`).then(r => r.json()),
    ]).then(([s, t, v, c, co, inv]) => {
      setStats(s);
      setTrends(t);
      setTopVendors(v);
      setCategorySpend(c);
      setCashOutflow(co);
      setInvoices(inv.rows);
    }).catch(err=>{
      console.error('Fetch error', err);
    });
  }, []);

  const search = async () => {
    const r = await fetch(`${API}/invoices?q=${encodeURIComponent(q)}&limit=50`);
    const d = await r.json();
    setInvoices(d.rows);
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
      <Overview stats={stats} />
      <Charts trends={trends} cashOutflow={cashOutflow} topVendors={topVendors} categorySpend={categorySpend} />
      <InvoiceTable q={q} setQ={setQ} onSearch={search} rows={invoices} />
    </div>
  );
}
