import { PrismaClient } from '@prisma/client';
import { createTradeCounterExtension } from './prisma-middleware';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

const basePrisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

// Apply trade counter extension
export const prisma = basePrisma.$extends(createTradeCounterExtension(basePrisma)) as unknown as PrismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

export default prisma;
