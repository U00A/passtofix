const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-');
}

async function main() {
  console.log('Populating slugs for business profiles...');
  
  const profiles = await prisma.businessProfile.findMany({
    where: {
      OR: [
        { slug: null },
        { slug: '' }
      ]
    },
    select: {
      id: true,
      businessName: true,
      user: {
        select: {
          username: true
        }
      }
    }
  });

  console.log(`Found ${profiles.length} profiles to update.`);

  for (const profile of profiles) {
    const baseName = profile.businessName || profile.user.username || 'shop';
    const slug = slugify(baseName);
    
    console.log(`Updating profile ${profile.id}: ${baseName} -> ${slug}`);
    
    await prisma.businessProfile.update({
      where: { id: profile.id },
      data: { slug }
    });
  }

  console.log('Done!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
