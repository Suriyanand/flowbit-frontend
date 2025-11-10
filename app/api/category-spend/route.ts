import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    { category: 'Software', spend: 520000 },
    { category: 'Hardware', spend: 410000 },
    { category: 'Marketing', spend: 260000 },
    { category: 'Logistics', spend: 180000 },
    { category: 'Services', spend: 150000 },
  ];
  return NextResponse.json(data);
}
