import { PrismaClient, UserRole, SubscriptionTier } from "@prisma/client";
const prisma = new PrismaClient();
import bcrypt from "bcryptjs";

async function main() {
  console.log("🧹 Starting SGMHA Purge and Setup script...");

  // 1. Purge "Blida Tech" branding from database
  console.log("  Searching for legacy branding in Business Profiles...");
  const profiles = await prisma.businessProfile.findMany({
    where: {
      OR: [
        { businessName: { contains: "Blida Tech", mode: "insensitive" } },
        { businessName: { contains: "TechShop", mode: "insensitive" } },
        { description: { contains: "Blida Tech", mode: "insensitive" } },
      ]
    }
  });

  for (const profile of profiles) {
    const newName = profile.businessName
      .replace(/Blida Tech/gi, "SGMHA Hub")
      .replace(/TechShop/gi, "SGMHA Store");
    
    const newDesc = profile.description?.replace(/Blida Tech/gi, "SGMHA Hub") || profile.description;

    await prisma.businessProfile.update({
      where: { id: profile.id },
      data: {
        businessName: newName,
        description: newDesc,
      }
    });
    console.log(`    ✓ Updated business: ${profile.businessName} -> ${newName}`);
  }

  // 2. Setup Test Accounts
  const hashedPassword = await bcrypt.hash("password123", 12);

  // Admin
  console.log("  Setting up Admin account: admin@sgmha.com");
  await prisma.user.upsert({
    where: { email: "admin@sgmha.com" },
    update: {
      role: UserRole.ADMIN,
      isActive: true,
      onboardingCompleted: true,
    },
    create: {
      email: "admin@sgmha.com",
      name: "SGMHA Admin",
      username: "admin",
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
      onboardingCompleted: true,
    }
  });

  // Expert/Pro: ahmed@example.com
  console.log("  Promoting Ahmed to Pro/Expert: ahmed@example.com");
  await prisma.user.update({
    where: { email: "ahmed@example.com" },
    data: {
      role: UserRole.PRO,
      subscriptionTier: SubscriptionTier.PRO,
      isExpert: true,
      expertVerified: true,
      isActive: true,
    }
  });

  // Vendor: mohamed@example.com
  console.log("  Ensuring Vendor has correct business profile: mohamed@example.com");
  const mohamed = await prisma.user.findUnique({
    where: { email: "mohamed@example.com" },
    include: { businessProfile: true }
  });

  if (mohamed) {
    await prisma.user.update({
      where: { id: mohamed.id },
      data: {
        role: UserRole.BUSINESS,
        subscriptionTier: SubscriptionTier.PRO,
        isActive: true,
      }
    });

    if (!mohamed.businessProfile) {
      await prisma.businessProfile.create({
        data: {
          userId: mohamed.id,
          businessName: "Mohamed Repair Center",
          description: "Professional electronics repair services.",
          verified: true,
          themeConfig: JSON.stringify({
            theme: {
              colors: {
                primary: "222.2 47.4% 11.2%",
                secondary: "210 40% 96.1%",
                background: "0 0% 100%",
                foreground: "222.2 84% 4.9%",
                accent: "210 40% 96.1%"
              },
              typography: {
                fontFamily: "inter",
                scale: "default"
              },
              radius: "0.5rem",
              mode: "light"
            },
            branding: {
              storeName: "Mohamed Repair Center",
              logo: ""
            },
            sections: [
              {
                id: "hero-1",
                type: "hero-banner",
                props: {
                  title: "Welcome to Mohamed Repair Center",
                  subtitle: "High-quality repairs for your devices",
                  ctaText: "Get a Quote",
                  ctaLink: "#",
                  backgroundImage: "https://images.unsplash.com/photo-1581092921461-eab62e92c859?q=80&w=2070",
                  backgroundColor: "222.2 47.4% 11.2%",
                  overlayOpacity: 0.6,
                  alignment: "center",
                  height: "standard"
                }
              }
            ]
          })
        }
      });
    }
  }

  console.log("\n✅ SGMHA Setup complete!");
}

main()
  .catch((e) => {
    console.error("❌ Setup error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
