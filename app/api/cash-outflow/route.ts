import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    { date: '2025-10-06', outflow: 45000 },
    { date: '2025-10-13', outflow: 52000 },
    { date: '2025-10-20', outflow: 61000 },
    { date: '2025-10-27', outflow: 70000 },
    { date: '2025-11-03', outflow: 68000 },
  ];
  return NextResponse.json(data);
}
