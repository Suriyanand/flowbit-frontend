'use client';
import { useState } from 'react';

export function InvoiceTable({ q, setQ, onSearch, rows }:{ q:string; setQ:(v:string)=>void; onSearch:()=>void; rows:any[] }) {
  const [sort, setSort] = useState<{key:string; dir:'asc'|'desc'}>({ key:'date', dir:'desc' });

  const sortBy = (key:string) => {
    const dir = (sort.key===key && sort.dir==='desc') ? 'asc' : 'desc';
    setSort({ key, dir });
  };

  const sorted = [...rows].sort((a,b)=>{
    const k = sort.key;
    const va = a[k]; const vb = b[k];
    if (va < vb) return sort.dir==='asc' ? -1 : 1;
    if (va > vb) return sort.dir==='asc' ? 1 : -1;
    return 0;
  });

  return (
    <div className="rounded-2xl p-4 shadow-sm border bg-white">
      <div className="flex items-center gap-2 mb-3">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search vendor / invoice #" className="border rounded px-3 py-2 w-64" />
        <button onClick={onSearch} className="px-3 py-2 rounded bg-black text-white">Search</button>
      </div>

      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left border-b">
              <Th onClick={()=>sortBy('vendor')} label="Vendor" active={sort.key==='vendor'} dir={sort.dir} />
              <Th onClick={()=>sortBy('date')} label="Date" active={sort.key==='date'} dir={sort.dir} />
              <Th onClick={()=>sortBy('invoiceNumber')} label="Invoice #" active={sort.key==='invoiceNumber'} dir={sort.dir} />
              <Th onClick={()=>sortBy('amount')} label="Amount" active={sort.key==='amount'} dir={sort.dir} />
              <Th onClick={()=>sortBy('status')} label="Status" active={sort.key==='status'} dir={sort.dir} />
            </tr>
          </thead>
          <tbody>
            {sorted.map((r:any, i:number)=>(
              <tr key={i} className="border-b">
                <td className="p-2">{r.vendor}</td>
                <td className="p-2">{new Date(r.date).toLocaleDateString()}</td>
                <td className="p-2">{r.invoiceNumber}</td>
                <td className="p-2">{Number(r.amount).toLocaleString()}</td>
                <td className="p-2">{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th({ label, onClick, active, dir }:{label:string; onClick:()=>void; active:boolean; dir:'asc'|'desc'}) {
  return (
    <th className="p-2 cursor-pointer select-none" onClick={onClick}>
      <span className="inline-flex items-center gap-1">
        {label}
        {active ? (dir==='asc' ? '▲' : '▼') : ''}
      </span>
    </th>
  );
}
