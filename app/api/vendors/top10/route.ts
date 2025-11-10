import { NextResponse } from 'next/server';

export async function GET() {
  const data = [
    { vendor: 'Acme Corp', spend: 325000 },
    { vendor: 'Globex', spend: 290000 },
    { vendor: 'Umbrella', spend: 240000 },
    { vendor: 'Initech', spend: 220000 },
    { vendor: 'Stark Industries', spend: 210000 },
    { vendor: 'Wonka', spend: 175000 },
    { vendor: 'Hooli', spend: 168000 },
    { vendor: 'Vehement', spend: 150000 },
    { vendor: 'Oscorp', spend: 142000 },
    { vendor: 'Soylent', spend: 138000 },
  ];
  return NextResponse.json(data);
}
