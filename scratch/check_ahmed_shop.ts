import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const email = 'ahmed@example.com';
  console.log(`Checking shop for user: ${email}`);

  const user = await prisma.user.findUnique({
    where: { email },
    include: {
      businessProfile: true,
      products: true,
    }
  });

  if (!user) {
    console.error('User not found!');
    return;
  }

  console.log('User shop info:', {
    hasBusinessProfile: !!user.businessProfile,
    businessName: user.businessProfile?.businessName,
    businessSlug: user.businessProfile?.slug,
    productCount: user.products.length
  });

  if (!user.businessProfile) {
    console.log('Creating business profile for Ahmed...');
    await prisma.businessProfile.create({
      data: {
        userId: user.id,
        businessName: "Ahmed's Tech Shop",
        slug: "ahmed",
        description: "Premium tech solutions and repair services.",
        verified: true,
        verifiedAt: new Date(),
        config: {
          theme: {
            colors: {
              primary: "210 100% 50%",
              secondary: "210 10% 98%",
              accent: "210 100% 95%",
              background: "0 0% 100%",
              foreground: "222 47% 11%",
              muted: "210 40% 96.1%",
              border: "214.3 31.8% 91.4%"
            },
            typography: {
              fontFamily: "inter",
              scale: "standard"
            },
            radius: "0.75rem"
          },
          branding: {
            storeName: "Ahmed's Tech Shop",
            tagline: "Expert Tech Support",
            logo: null
          },
          sections: [
            {
              id: "hero-1",
              type: "hero-banner",
              props: {
                title: "Welcome to My Tech Shop",
                subtitle: "High quality parts and expert repair services.",
                alignment: "center",
                height: "standard",
                backgroundColor: "210 100% 50%",
                textColor: "0 0% 100%",
                showCta: true,
                ctaText: "View Products",
                overlayOpacity: 0.2
              }
            }
          ]
        }
      }
    });
    console.log('Business profile created.');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
