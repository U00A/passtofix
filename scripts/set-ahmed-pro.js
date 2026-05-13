const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Finding user Ahmed...');
  
  const ahmed = await prisma.user.findFirst({
    where: {
      OR: [
        { name: { contains: 'Ahmed', mode: 'insensitive' } },
        { username: { contains: 'Ahmed', mode: 'insensitive' } },
        { email: { contains: 'Ahmed', mode: 'insensitive' } }
      ]
    }
  });

  if (!ahmed) {
    console.log('User Ahmed not found.');
    return;
  }

  console.log(`Found user: ${ahmed.name} (${ahmed.username || ahmed.email})`);
  console.log('Updating to Expert and PRO status...');

  const updated = await prisma.user.update({
    where: { id: ahmed.id },
    data: {
      role: 'PRO',
      subscriptionTier: 'PRO',
      isExpert: true,
      expertVerified: true,
      expertVerifiedAt: new Date(),
    }
  });

  console.log('Update complete:', updated);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
