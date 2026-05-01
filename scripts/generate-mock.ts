import * as path from 'path';
import * as dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });

if (process.env.DIRECT_URL) {
  process.env.DATABASE_URL = process.env.DIRECT_URL;
}

import { PrismaClient } from "@prisma/client";
import { AVATARS, USERS, TAGS, PROBLEMS, MARKETPLACE, EXPERT_COMMENTS } from "./seed-data";

const prisma = new PrismaClient();
const MOCK_DOMAIN = "@mock.passtofix.local";

// ═══════════════════════════════════════════════
// PHASE 1: DEEP CLEAN
// ═══════════════════════════════════════════════
async function cleanup() {
  console.log("🧹 Phase 1: Deep cleaning all mock & example data...\n");

  // Find all mock users
  const mockUsers = await prisma.user.findMany({
    where: {
      OR: [
        { email: { endsWith: MOCK_DOMAIN } },
        { email: { endsWith: "@example.com" } },
      ],
    },
    select: { id: true, email: true },
  });
  const ids = mockUsers.map((u) => u.id);

  if (ids.length === 0) {
    console.log("  No mock users found. Skipping cleanup.\n");
    return;
  }

  console.log(`  Found ${ids.length} mock/example users to remove...`);

  // Delete in dependency order (non-cascading relations first)
  await prisma.installmentPayment.deleteMany({ where: { plan: { OR: [{ buyerId: { in: ids } }, { sellerId: { in: ids } }] } } });
  await prisma.installmentPlan.deleteMany({ where: { OR: [{ buyerId: { in: ids } }, { sellerId: { in: ids } }] } });
  await prisma.consultationReview.deleteMany({ where: { consultation: { OR: [{ customerId: { in: ids } }, { expertId: { in: ids } }] } } });
  await prisma.payment.deleteMany({ where: { payerId: { in: ids } } });
  await prisma.consultation.deleteMany({ where: { OR: [{ customerId: { in: ids } }, { expertId: { in: ids } }] } });
  await prisma.transactionMessage.deleteMany({ where: { transaction: { OR: [{ buyerId: { in: ids } }, { sellerId: { in: ids } }] } } });
  await prisma.transaction.deleteMany({ where: { OR: [{ buyerId: { in: ids } }, { sellerId: { in: ids } }] } });
  await prisma.review.deleteMany({ where: { OR: [{ reviewerId: { in: ids } }, { revieweeId: { in: ids } }] } });
  await prisma.booking.deleteMany({ where: { OR: [{ customerId: { in: ids } }, { providerId: { in: ids } }] } });
  await prisma.message.deleteMany({ where: { senderId: { in: ids } } });
  await prisma.chatParticipant.deleteMany({ where: { userId: { in: ids } } });

  // Cascading relations handled by Prisma, but clean explicitly for safety
  await prisma.vote.deleteMany({ where: { userId: { in: ids } } });
  await prisma.comment.deleteMany({ where: { authorId: { in: ids } } });
  await prisma.problem.deleteMany({ where: { authorId: { in: ids } } });
  await prisma.marketplaceItem.deleteMany({ where: { sellerId: { in: ids } } });

  // Delete users (cascades: accounts, sessions, follows, bookmarks, notifications, etc.)
  const deleted = await prisma.user.deleteMany({
    where: { id: { in: ids } },
  });

  console.log(`  ✓ Removed ${deleted.count} users and all related data.\n`);
}

// ═══════════════════════════════════════════════
// PHASE 2: SEED ACCURATE DATA
// ═══════════════════════════════════════════════
async function seed() {
  console.log("🌱 Phase 2: Seeding accurate, category-specific data...\n");

  // Ensure categories and wilayas exist
  const categories = await prisma.category.findMany();
  const catMap = new Map(categories.map((c) => [c.slug, c.id]));

  if (categories.length === 0) {
    console.error("  ❌ No categories found! Run `npm run db:seed` first.");
    process.exit(1);
  }

  // ── TAGS ──
  console.log("  📌 Creating tags...");
  const tagMap = new Map<string, string>();
  for (const t of TAGS) {
    const tag = await prisma.tag.upsert({
      where: { name: t.name },
      update: {},
      create: { name: t.name, slug: t.slug, usageCount: Math.floor(Math.random() * 50) + 5 },
    });
    tagMap.set(t.name, tag.id);
  }
  console.log(`  ✓ ${TAGS.length} tags ready`);

  // ── USERS ──
  console.log("  👤 Creating users...");
  const createdUsers: { id: string; isExpert: boolean; wilayaId: number | null }[] = [];

  for (let i = 0; i < USERS.length; i++) {
    const u = USERS[i];
    const username = `${u.firstName.toLowerCase()}_${u.lastName.toLowerCase()}`;
    const email = `${username}${MOCK_DOMAIN}`;

    const user = await prisma.user.create({
      data: {
        email,
        username,
        name: `${u.firstName} ${u.lastName}`,
        image: AVATARS[u.avatar],
        bio: u.bio,
        role: u.isExpert ? "PRO" : "USER",
        isExpert: u.isExpert,
        expertVerified: u.isExpert,
        expertBio: u.isExpert ? u.bio : null,
        expertYearsExp: u.yearsExp || null,
        consultationRate: u.rate || null,
        minConsultation: u.isExpert ? 30 : null,
        consultationsCount: u.isExpert ? Math.floor(Math.random() * 80) + 10 : 0,
        averageRating: u.isExpert ? 4.2 + Math.random() * 0.7 : 0,
        totalRatings: u.isExpert ? Math.floor(Math.random() * 40) + 5 : 0,
        reputationPoints: u.repPoints,
        wilayaId: u.wilayaId,
        onboardingCompleted: true,
        subscriptionTier: u.isExpert ? "PRO" : "FREE",
        feedPreferences: { create: { showMarketplace: true, showProblems: true } },
      },
    });

    // Expert profile + categories
    if (u.isExpert && u.category) {
      const catId = catMap.get(u.category);
      if (catId) {
        await prisma.expertCategory.create({
          data: { userId: user.id, categoryId: catId, yearsExp: u.yearsExp },
        });
      }

      await prisma.expertProfile.create({
        data: {
          userId: user.id,
          professionalTitle: `Senior ${categories.find(c => c.slug === u.category)?.name || ''} Technician`,
          bio: u.bio,
          yearsExperience: u.yearsExp,
          isProfileComplete: true,
          baseRate: u.rate,
          services: {
            create: [{
              name: "Remote Diagnostic",
              description: `Expert ${categories.find(c => c.slug === u.category)?.name || ''} diagnostic via video call`,
              duration: 30,
              price: u.rate / 100,
              deliveryMethod: "video",
            }],
          },
        },
      });

      // Business profile for Yassine (index 2)
      if ((u as any).hasBusiness) {
        await prisma.businessProfile.create({
          data: {
            userId: user.id,
            businessName: `${u.firstName} Fix Solutions`,
            description: `Professional repair center in ${u.wilayaId === 25 ? 'Constantine' : 'Algeria'}. Specializing in ${categories.find(c => c.slug === u.category)?.name || 'electronics'} repair with certified technicians.`,
            verified: true,
            wilayaId: u.wilayaId,
            logo: AVATARS[u.avatar],
          },
        });
      }
    }

    createdUsers.push({ id: user.id, isExpert: u.isExpert, wilayaId: u.wilayaId });
  }
  console.log(`  ✓ ${USERS.length} users created (${USERS.filter(u => u.isExpert).length} experts)`);

  // ── PROBLEMS ──
  console.log("  📝 Creating community problems...");
  for (const p of PROBLEMS) {
    const catId = catMap.get(p.category);
    if (!catId) continue;

    const author = createdUsers[p.userIdx];
    const slug = p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 80);

    const problem = await prisma.problem.create({
      data: {
        title: p.title,
        content: p.content,
        slug: `${slug}-${Date.now().toString(36)}`,
        categoryId: catId,
        authorId: author.id,
        wilayaId: author.wilayaId,
        status: p.status,
        urgency: p.urgency,
        viewCount: p.views,
        images: { create: [{ url: p.image, alt: p.title, order: 0 }] },
        tags: {
          create: p.tags
            .filter((t) => tagMap.has(t))
            .map((t) => ({ tag: { connect: { id: tagMap.get(t)! } } })),
        },
      },
    });

    // Add expert comment (the matching category expert)
    const expertComments = EXPERT_COMMENTS[p.category];
    if (expertComments) {
      const expertIdx = USERS.findIndex(u => u.isExpert && u.category === p.category);
      const commentIdx = PROBLEMS.filter(pp => pp.category === p.category).indexOf(p);

      if (expertIdx >= 0 && expertComments[commentIdx]) {
        await prisma.comment.create({
          data: {
            content: expertComments[commentIdx],
            authorId: createdUsers[expertIdx].id,
            problemId: problem.id,
            voteScore: Math.floor(Math.random() * 30) + 10,
          },
        });
      }
    }

    // Add a regular user comment too
    const randomUser = createdUsers[(p.userIdx + 2) % createdUsers.length];
    await prisma.comment.create({
      data: {
        content: getFollowUpComment(p.category),
        authorId: randomUser.id,
        problemId: problem.id,
        voteScore: Math.floor(Math.random() * 10),
      },
    });

    // Embedding (optional, skip on error)
    try {
      const EmbeddingEngine = (await import("../src/lib/ai/embedding-engine")).default;
      const vector = await EmbeddingEngine.generateEmbedding(`${problem.title} ${problem.content}`);
      await prisma.$executeRawUnsafe(`UPDATE "Problem" SET embedding = '[${vector.join(",")}]'::vector WHERE id = '${problem.id}'`);
    } catch {}
  }
  console.log(`  ✓ ${PROBLEMS.length} problems with expert answers`);

  // ── MARKETPLACE ──
  console.log("  📦 Creating marketplace listings...");
  for (const item of MARKETPLACE) {
    const catId = catMap.get(item.category);
    if (!catId) continue;

    const seller = createdUsers[item.sellerIdx];
    const slug = item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').substring(0, 80);

    const created = await prisma.marketplaceItem.create({
      data: {
        title: item.title,
        description: item.desc,
        slug: `${slug}-${Date.now().toString(36)}`,
        price: item.price,
        condition: item.condition,
        status: "ACTIVE",
        categoryId: catId,
        sellerId: seller.id,
        wilayaId: item.wilayaId,
        viewCount: Math.floor(Math.random() * 500) + 50,
        localPickup: true,
        shippingAvailable: true,
        shippingCost: item.price > 20000 ? 1200 : 600,
        images: { create: [{ url: item.image, alt: item.title, order: 0 }] },
      },
    });

    // Add a review from a random user
    const reviewer = createdUsers[(item.sellerIdx + 3) % createdUsers.length];
    await prisma.review.create({
      data: {
        rating: Math.floor(Math.random() * 2) + 4, // 4 or 5 stars
        content: getReviewComment(item.category),
        reviewerId: reviewer.id,
        revieweeId: seller.id,
        itemId: created.id,
      },
    });

    // Embedding (optional)
    try {
      const EmbeddingEngine = (await import("../src/lib/ai/embedding-engine")).default;
      const vector = await EmbeddingEngine.generateEmbedding(`${created.title} ${created.description}`);
      await prisma.$executeRawUnsafe(`UPDATE "MarketplaceItem" SET embedding = '[${vector.join(",")}]'::vector WHERE id = '${created.id}'`);
    } catch {}
  }
  console.log(`  ✓ ${MARKETPLACE.length} marketplace listings with reviews`);

  // ── FOLLOWS (experts follow each other) ──
  console.log("  🔗 Creating social connections...");
  const experts = createdUsers.filter((_, i) => USERS[i].isExpert);
  const regulars = createdUsers.filter((_, i) => !USERS[i].isExpert);
  let followCount = 0;

  for (const regular of regulars) {
    for (const expert of experts) {
      await prisma.follow.create({
        data: { followerId: regular.id, followingId: expert.id },
      });
      followCount++;
    }
  }
  console.log(`  ✓ ${followCount} follow relationships`);
}

// ═══════════════════════════════════════════════
// HELPER: Generate natural follow-up comments
// ═══════════════════════════════════════════════
function getFollowUpComment(category: string): string {
  const comments: Record<string, string[]> = {
    'mobile-devices': ['I had the same issue with my phone. Following this thread for updates.', 'Have you tried checking if the connector is seated properly? Sometimes it just needs a firm push.'],
    'computers': ['Exact same problem on my laptop. The thermal paste alone was not enough.', 'Try undervolting the CPU using ThrottleStop. It reduced my temps by 15 degrees.'],
    'home-appliances': ['This happened to my washer too. The pump was full of coins and hair clips.', 'Check YouTube for a teardown video of your specific model, it helps a lot.'],
    'entertainment': ['Same thing happened to my PS5 after a power outage. Rebuilding database fixed it for me.', 'My TV had the same WiFi issue. Setting DNS manually to 8.8.8.8 solved it.'],
    'power-charging': ['I replaced my UPS batteries with CSB brand and they lasted 4 years. Highly recommend.', 'Please stop using the sparking charger immediately. It can damage your motherboard.'],
    'tools': ['I bought the T12 station and it is amazing for the price. Way better than my old iron.', 'The UT61E is a great meter. Check the input capacitors too, they can cause drift.'],
    'audio': ['JBL speakers have a known Bluetooth chip issue. Sometimes reflowing the BGA chip fixes it.', 'I solved my mic buzzing with a cheap USB isolator from AliExpress. Works perfectly.'],
    'other': ['Great question about battery disposal. We really need better e-waste infrastructure here.', 'Yalidine Express with fragile stickers and double boxing works well for me.'],
  };
  const pool = comments[category] || comments['other']!;
  return pool[Math.floor(Math.random() * pool.length)];
}

function getReviewComment(category: string): string {
  const reviews: Record<string, string[]> = {
    'mobile-devices': ['Part arrived well packaged and works perfectly. Installed it on my phone with no issues.', 'Exactly as described. Quick shipping and the screen quality is great.'],
    'computers': ['GPU runs cool and quiet. Seller was honest about condition, very happy with purchase.', 'RAM works perfectly at rated speed. Good deal.'],
    'home-appliances': ['Pump was a direct fit for my LG washer. Fixed the drainage issue immediately.', 'Board works great. Seller even included a wiring diagram. Top service.'],
    'entertainment': ['Controller is in excellent condition, no drift at all. Great price.', 'Board was tested before shipping. Plug and play replacement.'],
    'power-charging': ['Batteries work great, UPS holds full charge now. Fresh manufacturing date as described.', 'Compact and powerful charger. Works with my Dell and MacBook.'],
    'tools': ['Station heats up incredibly fast. Best purchase for my repair workshop.', 'Complete toolkit, every bit I needed was included. Quality tools.'],
    'audio': ['Ear pads are soft and comfortable. My headphones feel brand new again.', 'Battery restored full playtime on my speaker. Easy installation.'],
    'other': ['Good quality anti-static equipment. Essential for board-level work.', 'Organizer is well made with secure latches. Very practical.'],
  };
  const pool = reviews[category] || reviews['other']!;
  return pool[Math.floor(Math.random() * pool.length)];
}

// ═══════════════════════════════════════════════
// MAIN
// ═══════════════════════════════════════════════
async function main() {
  console.log("╔══════════════════════════════════════════╗");
  console.log("║  SGMHA — Accurate Data Seeder v2.0      ║");
  console.log("╚══════════════════════════════════════════╝\n");

  await cleanup();
  await seed();

  console.log("\n╔══════════════════════════════════════════╗");
  console.log("║  ✅ SEEDING COMPLETE                     ║");
  console.log("╠══════════════════════════════════════════╣");
  console.log(`║  👤 ${USERS.length} Users (${USERS.filter(u => u.isExpert).length} experts)               ║`);
  console.log(`║  📝 ${PROBLEMS.length} Problems (2 per category)       ║`);
  console.log(`║  📦 ${MARKETPLACE.length} Marketplace items             ║`);
  console.log(`║  📌 ${TAGS.length} Tags                            ║`);
  console.log("╚══════════════════════════════════════════╝");
}

main()
  .catch((e) => { console.error("❌ Seed error:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
