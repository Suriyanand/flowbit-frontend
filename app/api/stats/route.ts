import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    totalSpendYTD: 3250000,
    totalInvoices: 842,
    documentsUploaded: 842,
    averageInvoiceValue: 3859.52
  });
}
