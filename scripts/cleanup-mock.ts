import * as path from 'path';
import * as dotenv from 'dotenv';
dotenv.config({ path: path.resolve(__dirname, '../.env') });

if (process.env.DIRECT_URL) {
  process.env.DATABASE_URL = process.env.DIRECT_URL;
}

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const MOCK_DOMAIN = "@mock.passtofix.local";

async function main() {
  console.log(`🧹 Scanning database for all mock entities ending in '${MOCK_DOMAIN}'...`);

  // This will cascade delete Problems, MarketplaceItems, Comments, Responses, Likes, Follows inside Prisma
  const deletedUsers = await prisma.user.deleteMany({
    where: {
      email: {
        endsWith: MOCK_DOMAIN,
      },
    },
  });

  console.log(`✅ SUCCESS: Pulverized ${deletedUsers.count} mock users along with all their cascaded data!`);
}

main()
  .catch((e) => {
    console.error("❌ Clean-up script failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
