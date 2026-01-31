
import prisma from "../src/lib/prisma";

const updates = [
  { slug: "mobile-devices", icon: "/icons/categories/mobile.svg" },
  { slug: "computers", icon: "/icons/categories/computers.svg" },
  { slug: "home-appliances", icon: "/icons/categories/home.svg" },
  { slug: "entertainment", icon: "/icons/categories/entertainment.svg" },
  { slug: "power-charging", icon: "/icons/categories/power.svg" },
  { slug: "tools", icon: "/icons/categories/tools.svg" },
  { slug: "audio", icon: "/icons/categories/audio.svg" },
  { slug: "other", icon: "/icons/categories/other.svg" },
];

async function main() {
  console.log("Updating category icons...");
  
  for (const update of updates) {
    try {
      await prisma.category.update({
        where: { slug: update.slug },
        data: { icon: update.icon },
      });
      console.log(`✓ Updated ${update.slug}`);
    } catch (error) {
      console.error(`Error updating ${update.slug}:`, error);
    }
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
