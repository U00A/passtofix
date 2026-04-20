import * as path from 'path';
import * as dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Force Prisma to bypass Supabase Pooler timeout by using the direct port (5432)
if (process.env.DIRECT_URL) {
  process.env.DATABASE_URL = process.env.DIRECT_URL;
}

import { PrismaClient } from "@prisma/client";
import { faker } from "@faker-js/faker";
import EmbeddingEngine from "../src/lib/ai/embedding-engine";

const prisma = new PrismaClient();
const MOCK_DOMAIN = "@mock.passtofix.local";

const MOCK_USER_COUNT = 40;
const MOCK_PROBLEM_COUNT = 80;
const MOCK_MARKETPLACE_COUNT = 40;

// ---------------------------------------------------------
// REALISTIC DATA DICTIONARIES (Algerian / North African)
// ---------------------------------------------------------
const ALG_FIRST_NAMES = ["Ahmed", "Yassine", "Amine", "Walid", "Karim", "Ayoub", "Mohamed", "Tarek", "Mehdi", "Hisham", "Ilies", "Sarah", "Khadija", "Amina", "Rania", "Meriem", "Fatima", "Leila", "Selma", "Nadia", "Omar", "Imane", "Zineb", "Soufiane", "Hamza"];
const ALG_LAST_NAMES = ["Benali", "Mansouri", "Saidi", "Haddad", "Brahimi", "Bennacer", "Mahrez", "Kassaa", "Belkacem", "Bouchama", "Zerrouki", "Meziane", "Lounis", "Hamza", "Ait-Ali", "Laribi", "Kaci", "Yahiaoui", "Smaili"];
const PRO_TITLES = ["Master Plumber", "Senior Electrician", "HVAC Specialist", "Home Renovation Expert", "Diagnostic Mechanic", "Custom Furniture Carpenter"];

const UNSPLASH_AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
];

const PROBLEM_PROMPTS = [
  { keywords: ["plumb", "water", "pipe"], title: "Water heater leaking from the bottom valve", content: "I woke up this morning to find a large puddle under my 100L electric water heater. It seems to be dripping specifically from the pressure relief valve. Is this something I can tighten myself, or do I need a total replacement?", image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=800&h=600&fit=crop" },
  { keywords: ["plumb", "water", "pipe"], title: "Low water pressure in kitchen faucet only", content: "The water pressure across the house is fine, but the kitchen faucet has suddenly dropped to a trickle. I removed the aerator and cleaned it, but it didn't solve the issue. Any ideas?", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop" },
  { keywords: ["electr", "power", "wire"], title: "Main breaker trips whenever AC is turned on", content: "It's starting to get hot, but every time I turn on the split AC unit in the living room, the main house circuit breaker trips within 5 minutes. Tried checking the plug but it looks fine.", image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop" },
  { keywords: ["electr", "power", "wire"], title: "How to properly wire a 2-way light switch?", content: "I'm trying to install a 2-way lighting circuit for my hallway. I have the L1 and L2 wires but I keep shorting the circuit. Does anyone have a proper diagram for Algerian home standards?", image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=800&h=600&fit=crop" },
  { keywords: ["car", "auto", "mechan", "vehicle"], title: "2018 Peugeot 208 engine light flashing", content: "The check engine light on my Peugeot 1.6 VTi started flashing today and the engine feels like it is heavily vibrating at low RPM. Is it safe to drive to the nearest mechanic?", image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop" },
  { keywords: ["car", "auto", "mechan", "vehicle"], title: "Squealing noise from brakes on Hyundai Accent", content: "I recently replaced my front brake pads, but now they squeal loudly every time I come to a stop. Could it be a completely defective pad, or did the mechanic forget to apply grease?", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop" },
  { keywords: ["appliance", "machine", "repair"], title: "Washing machine won't drain (LG 8kg)", content: "My LG front-load washer completes the wash cycle but throws an 'OE' error and refuses to drain the water at the end. I checked the front filter and it's completely clean.", image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=800&h=600&fit=crop" },
  { keywords: ["paint", "decor", "home"], title: "Paint peeling due to humidity on walls", content: "Living near the coast in Algiers and the bottom of my walls are constantly peeling paint due to trapped humidity. Does anyone recommend a specific anti-humidity primer that actually works?", image: "https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?w=800&h=600&fit=crop" },
  { keywords: ["build", "construct", "mason"], title: "Hairline cracks in ceiling plaster", content: "My new apartment has several hairline cracks running across the ceiling plaster. Should I scrape it down and re-plaster entirely, or just use joint compound?", image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop" },
  { keywords: [], title: "Looking for advice on solar panel installation", content: "I'm considering going completely off-grid for my villa in the south. What is the typical cost per kW installed nowadays, including the inverters?", image: "https://images.unsplash.com/photo-1509391366360-1f9509ce158a?w=800&h=600&fit=crop" }
];

const MARKETPLACE_PROMPTS = [
  { title: "Bosch Professional Drill GSB 18V", desc: "Brand new in box, never used. Comes with 2 batteries and fast charger. Perfect for professional masonry work.", price: 28000, condition: "NEW", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=600&fit=crop" },
  { title: "Diagnostic Scanner OBD2 Launch CRP123", desc: "Used for a few months in my workshop. Upgraded to a bigger scanner. Works flawlessly on almost all modern cars.", price: 15500, condition: "GOOD", image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=800&h=600&fit=crop" },
  { title: "Digital Multimeter Fluke 115", desc: "Authentic Fluke multimeter, highly accurate. Selling because I bought the 117 model. Probes included.", price: 21000, condition: "LIKE_NEW", image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop" },
  { title: "Used Copper Pipes (Scrap/Reuse)", desc: "About 20 meters of used copper pipes from an old AC installation. Good condition, can be cleaned and reused.", price: 4000, condition: "FAIR", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop" },
  { title: "Stihl Chainsaw MS 170", desc: "Gas powered chainsaw. Perfect for cutting firewood or clearing small trees. Needs a new spark plug but engine runs.", price: 12000, condition: "GOOD", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=600&fit=crop" },
  { title: "Makita Angle Grinder 900W", desc: "Heavy duty angle grinder. Lightly used for a home project. Comes with 5 cutting discs.", price: 8500, condition: "GOOD", image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800&h=600&fit=crop" },
  { title: "Complete Mechanic Tool Set 150pcs", desc: "Stanley socket set, missing one 10mm socket but otherwise complete. Great for DIY car repairs.", price: 18000, condition: "FAIR", image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&h=600&fit=crop" },
  { title: "Dewalt Laser Level 360", desc: "Green cross line laser level. Very bright, excellent for indoor tiling and ceiling work.", price: 32000, condition: "LIKE_NEW", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&h=600&fit=crop" }
];

function getContextualProblem(categoryName: string) {
  const cat = categoryName.toLowerCase();
  const matched = PROBLEM_PROMPTS.filter(p => p.keywords.some(kw => cat.includes(kw)));
  if (matched.length > 0) return faker.helpers.arrayElement(matched);
  return faker.helpers.arrayElement(PROBLEM_PROMPTS); // Fallback
}

async function main() {
  console.log("🚀 Initializing Hyper-Realistic Generator Suite...");
  
  // 0. Ensure pgvector extension is enabled
  try {
    await prisma.$executeRawUnsafe('CREATE EXTENSION IF NOT EXISTS vector;');
    console.log("✅ pgvector extension ensured.");
  } catch (e) {
    console.error("❌ Failed to enable pgvector extension. Vectors might fail:", e);
  }

  // 1. Get Categories and Wilayas
  const categories = await prisma.category.findMany();
  const wilayas = await prisma.wilaya.findMany();

  if (categories.length === 0 || wilayas.length === 0) {
    console.warn("⚠️ Warning: Your database lacks Categories or Wilayas.");
  }

  // 2. Generate Authentic Mock Users
  console.log(`👤 Identifying ${MOCK_USER_COUNT} Genuine Profiles...`);
  const createdUsers = [];
  
  for (let i = 0; i < MOCK_USER_COUNT; i++) {
    const firstName = faker.helpers.arrayElement(ALG_FIRST_NAMES);
    const lastName = faker.helpers.arrayElement(ALG_LAST_NAMES);
    const isExpert = Math.random() > 0.5;
    
    const username = `${firstName.toLowerCase()}${lastName.toLowerCase()}${faker.string.numeric(3)}`;

    const user = await prisma.user.create({
      data: {
        email: `${username}${MOCK_DOMAIN}`,
        username: username,
        name: `${firstName} ${lastName}`,
        image: faker.helpers.arrayElement(UNSPLASH_AVATARS),
        role: isExpert ? "PRO" : "USER",
        isExpert: isExpert,
        expertBio: isExpert ? `Experienced ${faker.helpers.arrayElement(PRO_TITLES)} working in ${wilayas[i % wilayas.length]?.name || 'Algiers'} for over ${faker.number.int({ min: 5, max: 20 })} years. Fast and reliable service.` : null,
        expertVerified: isExpert,
        birthDate: faker.date.birthdate({ min: 22, max: 60, mode: 'age' }),
        interests: [categories[i % categories.length]?.name || "General"],
        reputationPoints: isExpert ? faker.number.int({ min: 500, max: 4500 }) : faker.number.int({ min: 0, max: 300 }),
        wilayaId: wilayas[i % wilayas.length]?.id,
        feedPreferences: {
          create: {
            showMarketplace: true,
            showProblems: true,
          }
        }
      }
    });
    createdUsers.push(user);
  }

  // 3. Generate Realistic Problems with Images and AI Vector Fusions
  console.log(`🔥 Posting ${MOCK_PROBLEM_COUNT} Real-World Problems...`);
  for (let i = 0; i < MOCK_PROBLEM_COUNT; i++) {
    const author = faker.helpers.arrayElement(createdUsers);
    const category = faker.helpers.arrayElement(categories);
    const wilaya = faker.helpers.arrayElement(wilayas);
    
    const context = getContextualProblem(category?.name || "");
    const slug = faker.helpers.slugify(context.title).toLowerCase() + '-' + faker.string.uuid().substring(0,6);

    const problem = await prisma.problem.create({
      data: {
        title: context.title,
        content: context.content,
        slug: slug,
        categoryId: category?.id!,
        wilayaId: wilaya?.id || author.wilayaId,
        authorId: author.id,
        viewCount: faker.number.int({ min: 10, max: 5000 }),
        status: faker.helpers.arrayElement(['OPEN', 'OPEN', 'ANSWERED']),
        createdAt: faker.date.recent({ days: 14 }),
        images: {
          create: { url: context.image, order: 0 }
        }
      }
    });

    try {
      const textToEmbed = `${problem.title}. ${problem.content}`;
      const vector = await EmbeddingEngine.generateEmbedding(textToEmbed);
      const vectorString = `[${vector.join(',')}]`;
      
      await prisma.$executeRawUnsafe(`UPDATE "Problem" SET embedding = '${vectorString}'::vector WHERE id = '${problem.id}'`);
    } catch (aiError) {
       console.error(`AI Error for ${problem.id}: ${aiError}`);
    }
  }

  // 4. Generate Marketplace Inventory
  console.log(`📦 Stocking ${MOCK_MARKETPLACE_COUNT} Trading/Marketplace Items...`);
  for (let i = 0; i < MOCK_MARKETPLACE_COUNT; i++) {
    const seller = faker.helpers.arrayElement(createdUsers.filter(u => u.isExpert)) || createdUsers[0];
    const category = faker.helpers.arrayElement(categories);
    const wilaya = faker.helpers.arrayElement(wilayas);
    
    const marketDetails = faker.helpers.arrayElement(MARKETPLACE_PROMPTS);
    const slug = faker.helpers.slugify(marketDetails.title).toLowerCase() + '-' + faker.string.uuid().substring(0,6);

    const mItem = await prisma.marketplaceItem.create({
      data: {
        title: marketDetails.title,
        description: marketDetails.desc,
        slug: slug,
        price: marketDetails.price,
        condition: marketDetails.condition as any,
        status: 'ACTIVE',
        categoryId: category?.id!,
        wilayaId: wilaya?.id || seller.wilayaId!,
        sellerId: seller.id,
        viewCount: faker.number.int({ min: 50, max: 2000 }),
        createdAt: faker.date.recent({ days: 14 }),
        images: {
          create: { url: marketDetails.image, order: 0 }
        }
      }
    });

    try {
      const textToEmbed = `${mItem.title}. ${mItem.description}`;
      const vector = await EmbeddingEngine.generateEmbedding(textToEmbed);
      const vectorString = `[${vector.join(',')}]`;
      
      await prisma.$executeRawUnsafe(`UPDATE "MarketplaceItem" SET embedding = '${vectorString}'::vector WHERE id = '${mItem.id}'`);
    } catch (aiError) {
       console.error(`AI Error for Item ${mItem.id}: ${aiError}`);
    }
  }

  console.log(`✅ SUCCESS: Hyper-Realistic Test Matrix Deployed.`);
}

main()
  .catch((e) => {
    console.error("Generator failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
