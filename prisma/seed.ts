import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const vendor = await prisma.vendor.create({
    data: {
      name: 'Acme Corp',
      category: 'Software',
      invoices: {
        create: [
          { invoiceNumber: 'INV-001', issueDate: new Date('2025-10-01'), status: 'PAID', totalAmount: 45000 },
          { invoiceNumber: 'INV-002', issueDate: new Date('2025-10-15'), status: 'PENDING', totalAmount: 32000 },
          { invoiceNumber: 'INV-003', issueDate: new Date('2025-11-05'), status: 'APPROVED', totalAmount: 29000 }
        ]
      }
    }
  });

  console.log('✅ Seed complete:', vendor);
}

main()
  .catch((e) => {
    console.error('❌ Error during seed:', e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
