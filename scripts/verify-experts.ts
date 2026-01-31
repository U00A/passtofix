
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function verifyExperts() {
  console.log('Verifying all experts...');
  await prisma.user.updateMany({
    where: { 
      email: { in: ['ahmed@example.com', 'fatima@example.com', 'mohamed@example.com'] } 
    },
    data: {
      isExpert: true,
      expertVerified: true,
      expertYearsExp: 5,
      consultationRate: 150000, // 1500 DA
      minConsultation: 30,
    }
  });
  console.log('Experts verified successfully!');
}

verifyExperts()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
