'use client';

export function Overview({ stats }: { stats: any }) {
  const items = [
    { label: "Total Spend (YTD)", value: stats?.totalSpendYTD ?? 0 },
    { label: "Total Invoices Processed", value: stats?.totalInvoices ?? 0 },
    { label: "Documents Uploaded", value: stats?.documentsUploaded ?? 0 },
    { label: "Average Invoice Value", value: stats?.averageInvoiceValue ?? 0 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {items.map((x) => (
        <div key={x.label} className="rounded-2xl border bg-white shadow-sm p-4">
          <div className="text-xs uppercase tracking-wide text-gray-500">{x.label}</div>
          <div className="mt-2 text-2xl font-semibold">{Number(x.value).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
