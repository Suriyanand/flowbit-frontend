'use client';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, BarChart, Bar, PieChart, Pie } from 'recharts';

export function Charts({ trends, cashOutflow, topVendors, categorySpend }:{ trends:any[]; cashOutflow:any[]; topVendors:any[]; categorySpend:any[]; }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Invoice Volume + Value Trend">
        <LineChart width={600} height={300} data={trends}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="count" />
          <Line type="monotone" dataKey="spend" />
        </LineChart>
      </Card>

      <Card title="Cash Outflow Forecast">
        <BarChart width={600} height={300} data={cashOutflow}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="outflow" />
        </BarChart>
      </Card>

      <Card title="Spend by Vendor (Top 10)">
        <BarChart width={600} height={300} data={topVendors} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="vendor" type="category" width={140} />
          <Tooltip />
          <Bar dataKey="spend" />
        </BarChart>
      </Card>

      <Card title="Spend by Category">
        <PieChart width={600} height={300}>
          <Pie data={categorySpend} dataKey="spend" nameKey="category" outerRadius={120} label />
          <Tooltip />
        </PieChart>
      </Card>
    </div>
  );
}

function Card({ title, children }: any) {
  return (
    <div className="rounded-2xl p-4 shadow-sm border bg-white">
      <h3 className="font-semibold mb-2">{title}</h3>
      <div className="w-full overflow-x-auto">{children}</div>
    </div>
  );
}
