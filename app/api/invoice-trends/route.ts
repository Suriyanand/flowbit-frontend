import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    { month: '2025-01', count: 50, spend: 120000 },
    { month: '2025-02', count: 61, spend: 145000 },
    { month: '2025-03', count: 70, spend: 171000 },
    { month: '2025-04', count: 66, spend: 163000 },
    { month: '2025-05', count: 72, spend: 182000 },
    { month: '2025-06', count: 68, spend: 175000 },
    { month: '2025-07', count: 74, spend: 188000 },
    { month: '2025-08', count: 79, spend: 201000 },
    { month: '2025-09', count: 80, spend: 210000 },
    { month: '2025-10', count: 85, spend: 225000 },
  ];
  return NextResponse.json(data);
}
