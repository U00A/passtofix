import { PrismaClient } from '@prisma/client';
import { createTradeCounterExtension } from './prisma-middleware';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let datasourceUrl = process.env.DATABASE_URL;
if (datasourceUrl) {
  if (datasourceUrl.includes('connection_limit=1')) {
    datasourceUrl = datasourceUrl.replace('connection_limit=1', 'connection_limit=5');
  } else if (!datasourceUrl.includes('connection_limit=')) {
    const separator = datasourceUrl.includes('?') ? '&' : '?';
    datasourceUrl = `${datasourceUrl}${separator}connection_limit=5`;
  }
}

const basePrisma = new PrismaClient({
  datasourceUrl,
});

// Apply trade counter extension
export const prisma = basePrisma.$extends(createTradeCounterExtension(basePrisma)) as unknown as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
