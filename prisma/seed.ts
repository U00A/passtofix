import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
import bcrypt from "bcryptjs";

// Algeria's 58 Wilayas
const wilayas = [
  { id: 1, code: "01", name: "Adrar", nameAr: "أدرار" },
  { id: 2, code: "02", name: "Chlef", nameAr: "الشلف" },
  { id: 3, code: "03", name: "Laghouat", nameAr: "الأغواط" },
  { id: 4, code: "04", name: "Oum El Bouaghi", nameAr: "أم البواقي" },
  { id: 5, code: "05", name: "Batna", nameAr: "باتنة" },
  { id: 6, code: "06", name: "Béjaïa", nameAr: "بجاية" },
  { id: 7, code: "07", name: "Biskra", nameAr: "بسكرة" },
  { id: 8, code: "08", name: "Béchar", nameAr: "بشار" },
  { id: 9, code: "09", name: "Blida", nameAr: "البليدة" },
  { id: 10, code: "10", name: "Bouira", nameAr: "البويرة" },
  { id: 11, code: "11", name: "Tamanrasset", nameAr: "تمنراست" },
  { id: 12, code: "12", name: "Tébessa", nameAr: "تبسة" },
  { id: 13, code: "13", name: "Tlemcen", nameAr: "تلمسان" },
  { id: 14, code: "14", name: "Tiaret", nameAr: "تيارت" },
  { id: 15, code: "15", name: "Tizi Ouzou", nameAr: "تيزي وزو" },
  { id: 16, code: "16", name: "Algiers", nameAr: "الجزائر" },
  { id: 17, code: "17", name: "Djelfa", nameAr: "الجلفة" },
  { id: 18, code: "18", name: "Jijel", nameAr: "جيجل" },
  { id: 19, code: "19", name: "Sétif", nameAr: "سطيف" },
  { id: 20, code: "20", name: "Saïda", nameAr: "سعيدة" },
  { id: 21, code: "21", name: "Skikda", nameAr: "سكيكدة" },
  { id: 22, code: "22", name: "Sidi Bel Abbès", nameAr: "سيدي بلعباس" },
  { id: 23, code: "23", name: "Annaba", nameAr: "عنابة" },
  { id: 24, code: "24", name: "Guelma", nameAr: "قالمة" },
  { id: 25, code: "25", name: "Constantine", nameAr: "قسنطينة" },
  { id: 26, code: "26", name: "Médéa", nameAr: "المدية" },
  { id: 27, code: "27", name: "Mostaganem", nameAr: "مستغانم" },
  { id: 28, code: "28", name: "M'Sila", nameAr: "المسيلة" },
  { id: 29, code: "29", name: "Mascara", nameAr: "معسكر" },
  { id: 30, code: "30", name: "Ouargla", nameAr: "ورقلة" },
  { id: 31, code: "31", name: "Oran", nameAr: "وهران" },
  { id: 32, code: "32", name: "El Bayadh", nameAr: "البيض" },
  { id: 33, code: "33", name: "Illizi", nameAr: "إليزي" },
  { id: 34, code: "34", name: "Bordj Bou Arréridj", nameAr: "برج بوعريريج" },
  { id: 35, code: "35", name: "Boumerdès", nameAr: "بومرداس" },
  { id: 36, code: "36", name: "El Tarf", nameAr: "الطارف" },
  { id: 37, code: "37", name: "Tindouf", nameAr: "تندوف" },
  { id: 38, code: "38", name: "Tissemsilt", nameAr: "تيسمسيلت" },
  { id: 39, code: "39", name: "El Oued", nameAr: "الوادي" },
  { id: 40, code: "40", name: "Khenchela", nameAr: "خنشلة" },
  { id: 41, code: "41", name: "Souk Ahras", nameAr: "سوق أهراس" },
  { id: 42, code: "42", name: "Tipaza", nameAr: "تيبازة" },
  { id: 43, code: "43", name: "Mila", nameAr: "ميلة" },
  { id: 44, code: "44", name: "Aïn Defla", nameAr: "عين الدفلى" },
  { id: 45, code: "45", name: "Naâma", nameAr: "النعامة" },
  { id: 46, code: "46", name: "Aïn Témouchent", nameAr: "عين تموشنت" },
  { id: 47, code: "47", name: "Ghardaïa", nameAr: "غرداية" },
  { id: 48, code: "48", name: "Relizane", nameAr: "غليزان" },
  { id: 49, code: "49", name: "Timimoun", nameAr: "تيميمون" },
  { id: 50, code: "50", name: "Bordj Badji Mokhtar", nameAr: "برج باجي مختار" },
  { id: 51, code: "51", name: "Ouled Djellal", nameAr: "أولاد جلال" },
  { id: 52, code: "52", name: "Béni Abbès", nameAr: "بني عباس" },
  { id: 53, code: "53", name: "In Salah", nameAr: "عين صالح" },
  { id: 54, code: "54", name: "In Guezzam", nameAr: "عين قزام" },
  { id: 55, code: "55", name: "Touggourt", nameAr: "تقرت" },
  { id: 56, code: "56", name: "Djanet", nameAr: "جانت" },
  { id: 57, code: "57", name: "El M'Ghair", nameAr: "المغير" },
  { id: 58, code: "58", name: "El Meniaa", nameAr: "المنيعة" },
];

// Categories (unified for problems and marketplace)
const categories = [
  { name: "Mobile Devices", nameAr: "الهواتف المحمولة", nameFr: "Appareils Mobiles", slug: "mobile-devices", icon: "/icons/categories/mobile.svg" },
  { name: "Computers & Laptops", nameAr: "الحواسيب", nameFr: "Ordinateurs", slug: "computers", icon: "/icons/categories/computers.svg" },
  { name: "Home Appliances", nameAr: "الأجهزة المنزلية", nameFr: "Électroménagers", slug: "home-appliances", icon: "/icons/categories/home.svg" },
  { name: "Entertainment", nameAr: "الترفيه", nameFr: "Divertissement", slug: "entertainment", icon: "/icons/categories/entertainment.svg" },
  { name: "Power & Charging", nameAr: "الطاقة والشحن", nameFr: "Alimentation", slug: "power-charging", icon: "/icons/categories/power.svg" },
  { name: "Tools & Equipment", nameAr: "الأدوات", nameFr: "Outils", slug: "tools", icon: "/icons/categories/tools.svg" },
  { name: "Audio", nameAr: "الصوتيات", nameFr: "Audio", slug: "audio", icon: "/icons/categories/audio.svg" },
  { name: "Other", nameAr: "أخرى", nameFr: "Autres", slug: "other", icon: "/icons/categories/other.svg" },
];

async function main() {
  console.log("🌱 Starting database seed...\n");

  // Seed Wilayas
  console.log("  Creating wilayas...");
  await prisma.wilaya.createMany({
    data: wilayas,
    skipDuplicates: true,
  });
  console.log(`  ✓ Created ${wilayas.length} wilayas`);

  // Seed Categories
  console.log("  Creating categories...");
  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { icon: cat.icon },
      create: cat,
    });
  }
  console.log(`  ✓ Created ${categories.length} categories`);

  // Create sample users
  console.log("  Creating sample users...");
  const hashedPassword = await bcrypt.hash("password123", 12);
  
  const user1 = await prisma.user.upsert({
    where: { email: "ahmed@example.com" },
    update: {
      password: hashedPassword,
      role: "PRO",
      isExpert: true,
      expertVerified: true,
      expertVerifiedAt: new Date(),
      subscriptionTier: "PRO",
      onboardingCompleted: true,
      expertBio: "Master technician with expertise in vintage hardware and modern PCB repair.",
      expertYearsExp: 8,
    },
    create: {
      email: "ahmed@example.com",
      name: "Ahmed Benali",
      username: "ahmed_benali",
      password: hashedPassword,
      role: "PRO",
      isExpert: true,
      expertVerified: true,
      expertVerifiedAt: new Date(),
      subscriptionTier: "PRO",
      onboardingCompleted: true,
      bio: "Electronics repair technician with 8+ years experience.",
      expertBio: "Master technician with expertise in vintage hardware and modern PCB repair.",
      expertYearsExp: 8,
      reputationPoints: 2450,
      wilayaId: 16, // Algiers
    },
  });

  const user2 = await prisma.user.upsert({
    where: { email: "fatima@example.com" },
    update: {
      password: hashedPassword,
      onboardingCompleted: true,
    },
    create: {
      email: "fatima@example.com",
      name: "Fatima Zohra",
      username: "fatima_z",
      password: hashedPassword,
      onboardingCompleted: true,
      bio: "Phone repair specialist. Samsung certified.",
      reputationPoints: 1580,
      wilayaId: 31, // Oran
    },
  });

  // Create Admin User
  await prisma.user.upsert({
    where: { email: "admin@sgmha.com" },
    update: {
      password: hashedPassword,
      role: "ADMIN",
      onboardingCompleted: true,
    },
    create: {
      email: "admin@sgmha.com",
      name: "SGMHA Administrator",
      username: "admin",
      password: hashedPassword,
      role: "ADMIN",
      onboardingCompleted: true,
      bio: "System Administrator",
      emailVerified: new Date(),
    },
  });

  const user3 = await prisma.user.upsert({
    where: { email: "mohamed@example.com" },
    update: {
      password: hashedPassword,
      role: "BUSINESS",
      onboardingCompleted: true,
      subscriptionTier: "PRO", // Needed for business storefronts
    },
    create: {
      email: "mohamed@example.com",
      name: "Mohamed Repair Pro",
      username: "mohamed_repair",
      password: hashedPassword,
      bio: "Professional repair shop owner.",
      role: "BUSINESS",
      onboardingCompleted: true,
      subscriptionTier: "PRO",
      reputationPoints: 3200,
      wilayaId: 25, // Constantine
      businessProfile: {
         create: {
             businessName: "Mohamed Repair Pro",
             description: "Best repair shop in Constantine. We fix phones, laptops and more.",
             wilayaId: 25,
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
                 storeName: "Mohamed Repair Pro",
                 logo: ""
               },
               sections: [
                 {
                   id: "hero-1",
                   type: "hero-banner",
                   props: {
                     title: "Welcome to Mohamed Repair Pro",
                     subtitle: "Expert repairs for all your electronics in Constantine",
                     ctaText: "Book Now",
                     ctaLink: "/book",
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
      }
    },
  });
  console.log("  ✓ Created Admin and Vendor users");

  // Get category for problems
  const mobileCategory = await prisma.category.findUnique({ where: { slug: "mobile-devices" } });
  const computerCategory = await prisma.category.findUnique({ where: { slug: "computers" } });

  // Create sample tags
  console.log("  Creating sample tags...");
  const tags = await Promise.all([
    prisma.tag.upsert({ where: { name: "samsung" }, update: {}, create: { name: "samsung", slug: "samsung" } }),
    prisma.tag.upsert({ where: { name: "iphone" }, update: {}, create: { name: "iphone", slug: "iphone" } }),
    prisma.tag.upsert({ where: { name: "screen" }, update: {}, create: { name: "screen", slug: "screen" } }),
    prisma.tag.upsert({ where: { name: "battery" }, update: {}, create: { name: "battery", slug: "battery" } }),
    prisma.tag.upsert({ where: { name: "laptop" }, update: {}, create: { name: "laptop", slug: "laptop" } }),
  ]);
  console.log(`  ✓ Created ${tags.length} tags`);

  // Create sample problems
  console.log("  Creating sample problems...");
  const problem1 = await prisma.problem.upsert({
    where: { slug: "samsung-galaxy-s21-screen-flickering" },
    update: {},
    create: {
      title: "Samsung Galaxy S21 screen flickering after drop - how to diagnose?",
      slug: "samsung-galaxy-s21-screen-flickering",
      content: "My Samsung Galaxy S21 fell and now the screen flickers randomly. Sometimes it works fine, then starts showing horizontal lines. What should I check first?",
      status: "OPEN",
      viewCount: 342,
      authorId: user1.id,
      categoryId: mobileCategory?.id || "",
      tags: {
        create: [
          { tag: { connect: { id: tags[0].id } } },
          { tag: { connect: { id: tags[2].id } } },
        ],
      },
    },
  });

  await prisma.problem.upsert({
    where: { slug: "macbook-pro-keyboard-liquid-spill" },
    update: {},
    create: {
      title: "MacBook Pro 2019 keyboard not responding after liquid spill",
      slug: "macbook-pro-keyboard-liquid-spill",
      content: "Spilled coffee on my MacBook Pro. Keyboard stopped working. Is this fixable or do I need a new top case?",
      status: "ANSWERED",
      viewCount: 156,
      authorId: user2.id,
      categoryId: computerCategory?.id || "",
      tags: {
        create: [
          { tag: { connect: { id: tags[4].id } } },
        ],
      },
    },
  });

  // Add comments (solutions)
  await prisma.comment.create({
    data: {
      content: "For the screen flickering, first try reseating the display connector. This often happens after a drop when the cable gets partially disconnected.",
      authorId: user3.id,
      problemId: problem1.id,
      voteScore: 18,
    },
  });
  console.log("  ✓ Created sample problems and comments");

  // Create marketplace items
  console.log("  Creating marketplace listings...");
  await prisma.marketplaceItem.upsert({
    where: { slug: "iphone-13-pro-oled-screen" },
    update: {},
    create: {
      title: "iPhone 13 Pro Original OLED Screen",
      slug: "iphone-13-pro-oled-screen",
      description: "Genuine Apple replacement screen for iPhone 13 Pro. Brand new, sealed.",
      price: 45000,
      negotiable: true,
      condition: "NEW",
      viewCount: 89,
      sellerId: user3.id,
      categoryId: mobileCategory?.id || "",
      wilayaId: 16,
      localPickup: true,
      shippingAvailable: true,
      shippingCost: 800,
    },
  });

  await prisma.marketplaceItem.upsert({
    where: { slug: "samsung-s21-battery-original" },
    update: {},
    create: {
      title: "Samsung Galaxy S21 Battery Original",
      slug: "samsung-s21-battery-original",
      description: "Original Samsung battery for Galaxy S21. New condition.",
      price: 8500,
      negotiable: false,
      condition: "NEW",
      viewCount: 45,
      sellerId: user1.id,
      categoryId: mobileCategory?.id || "",
      wilayaId: 31,
      localPickup: true,
      shippingAvailable: true,
      shippingCost: 500,
    },
  });
  console.log("  ✓ Created marketplace listings");

  // Create Expert Verification Candidate
  await prisma.user.upsert({
    where: { email: "expert@example.com" },
    update: {
       role: "PRO",
       isExpert: true,
       expertVerified: false,
       expertBio: "Specialist in micro-soldering and motherboard repair with 10 years of experience.",
       expertYearsExp: 10,
    },
    create: {
       email: "expert@example.com",
       name: "Zinedine Repair",
       username: "zinedine_pro",
       password: hashedPassword,
       role: "PRO",
       onboardingCompleted: true,
       isExpert: true,
       expertVerified: false,
       expertBio: "Specialist in micro-soldering and motherboard repair with 10 years of experience.",
       expertYearsExp: 10,
       reputationPoints: 500,
    }
  });

  // Create Reports
  console.log("  Creating moderation reports...");
  // @ts-ignore - Prisma types might be stale during build
  await prisma.report.create({
    data: {
      type: "SPAM",
      reason: "Suspicious listing",
      description: "This listing looks like a scam. The price is too low for a brand new screen.",
      status: "PENDING",
      reporterId: user2.id,
      reportedItemId: (await prisma.marketplaceItem.findFirst({ where: { slug: "iphone-13-pro-oled-screen" } }))?.id
    }
  });

  // @ts-ignore - Prisma types might be stale during build
  await prisma.report.create({
    data: {
      type: "USER",
      reason: "Harassment",
      description: "User is being rude in the comments.",
      status: "PENDING",
      reporterId: user1.id,
      reportedUserId: user2.id
    }
  });

  console.log("  ✓ Created moderation reports and expert candidates");

  console.log("\n✅ Database seeded successfully!");
  console.log("\n📋 Test Accounts (Password: password123)");
  console.log("   Admin:  admin@sgmha.com");
  console.log("   Vendor: mohamed@example.com (Business Profile & Shop)");
  console.log("   Expert: expert@example.com (Verification Pending)");
  console.log("   User:   ahmed@example.com");
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
