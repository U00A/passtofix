import { PrismaClient, UserRole, SubscriptionTier } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const email = 'ahmed@example.com';
  console.log(`Checking user: ${email}`);

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    console.error('User not found!');
    return;
  }

  console.log('Current user state:', {
    id: user.id,
    role: user.role,
    subscriptionTier: user.subscriptionTier,
    isExpert: user.isExpert,
    expertVerified: user.expertVerified
  });

  // Set as Expert and Pro plan
  const updatedUser = await prisma.user.update({
    where: { email },
    data: {
      role: UserRole.PRO,
      subscriptionTier: SubscriptionTier.PRO,
      isExpert: true,
      expertVerified: true,
      expertVerifiedAt: new Date(),
    },
  });

  console.log('Updated user state:', {
    id: updatedUser.id,
    role: updatedUser.role,
    subscriptionTier: updatedUser.subscriptionTier,
    isExpert: updatedUser.isExpert,
    expertVerified: updatedUser.expertVerified
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
