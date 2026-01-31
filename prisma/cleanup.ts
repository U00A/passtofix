// Script to clean up fake seeded data from database
// Run with: npx ts-node prisma/cleanup.ts

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function cleanup() {
  console.log('🧹 Starting database cleanup...');

  // Keep only real user accounts (those with @gmail.com or verified accounts)
  // Delete seeded test accounts
  const testEmails = [
    'ahmed@example.com',
    'fatima@example.com', 
    'karim@example.com',
    'amina@example.com',
    'youcef@example.com',
  ];

  // Delete related data first (due to foreign keys)
  console.log('Deleting test user data...');
  
  // Find test users
  const testUsers = await prisma.user.findMany({
    where: {
      email: { in: testEmails }
    },
    select: { id: true, email: true }
  });

  console.log(`Found ${testUsers.length} test accounts to remove`);

  for (const user of testUsers) {
    console.log(`Removing: ${user.email}`);
    
    // Delete user's problems, comments, votes, etc.
    await prisma.vote.deleteMany({ where: { userId: user.id } });
    await prisma.comment.deleteMany({ where: { authorId: user.id } });
    await prisma.problem.deleteMany({ where: { authorId: user.id } });
    await prisma.marketplaceItem.deleteMany({ where: { sellerId: user.id } });
    await prisma.account.deleteMany({ where: { userId: user.id } });
    await prisma.session.deleteMany({ where: { userId: user.id } });
    
    // Delete the user
    await prisma.user.delete({ where: { id: user.id } });
  }

  console.log('✅ Cleanup complete!');
  
  // Show remaining users
  const remainingUsers = await prisma.user.findMany({
    select: { email: true, name: true, createdAt: true }
  });
  
  console.log(`\nRemaining users (${remainingUsers.length}):`);
  remainingUsers.forEach(u => console.log(`  - ${u.email} (${u.name})`));
}

cleanup()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
