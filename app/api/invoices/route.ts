import { NextRequest, NextResponse } from 'next/server';

const rows = Array.from({length: 50}).map((_,i)=>{
  const vendors = ['Acme Corp', 'Globex', 'Umbrella', 'Initech', 'Stark Industries', 'Wonka', 'Hooli'];
  const statuses = ['PENDING','APPROVED','PAID','OVERDUE'];
  const vendor = vendors[i % vendors.length];
  const status = statuses[i % statuses.length];
  const date = new Date(2025, 9, 1 + i); // Oct 2025
  const amount = Math.round(1000 + Math.random()*9000);
  return {
    vendor,
    date: date.toISOString(),
    invoiceNumber: `INV-${1000+i}`,
    amount,
    status
  };
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get('q') || '').toLowerCase();
  const limit = Number(searchParams.get('limit') || 50);

  const filtered = rows.filter(r => !q || r.vendor.toLowerCase().includes(q) || r.invoiceNumber.toLowerCase().includes(q));
  return NextResponse.json({ total: filtered.length, rows: filtered.slice(0, limit) });
}
